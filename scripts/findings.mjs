#!/usr/bin/env node
/**
 * Findings toolkit (zero dependencies).
 *
 *   node scripts/findings.mjs new <CATEGORY> <severity> "<title>"   Create a finding from the template
 *   node scripts/findings.mjs index                                  Regenerate docs/FINDINGS.md
 *   node scripts/findings.mjs check                                  Validate all findings and the register
 *
 * Process documentation: docs/findings/README.md
 */
import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ITEMS_DIR = join(ROOT, 'docs/findings/items');
const TEMPLATE = join(ROOT, 'docs/findings/TEMPLATE.md');
const REGISTER = join(ROOT, 'docs/FINDINGS.md');

// ---------------------------------------------------------------------------
// Schema
// ---------------------------------------------------------------------------

const CATEGORIES = {
    BLD: 'Build & Release',
    DEP: 'Dependencies',
    SCSS: 'SCSS Source',
    DOC: 'Documentation',
    REPO: 'Repository Hygiene',
};
const SEVERITIES = ['critical', 'high', 'medium', 'low', 'info'];
const OPEN_STATUSES = ['open', 'in-review'];
const CLOSED_STATUSES = ['resolved', 'accepted-risk', 'wont-fix', 'invalid'];
const STATUSES = [...OPEN_STATUSES, ...CLOSED_STATUSES];

const REQUIRED_FIELDS = ['id', 'title', 'status', 'severity', 'category', 'reported', 'updated', 'locations'];
const REQUIRED_SECTIONS = ['Summary', 'Evidence', 'Impact', 'Recommendation'];
const ID_RE = new RegExp(`^F-(${Object.keys(CATEGORIES).join('|')})-(\\d{3})$`);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// ---------------------------------------------------------------------------
// Parsing
// ---------------------------------------------------------------------------

const unquote = (v) => v.trim().replace(/^(["'])(.*)\1$/, '$2');

function parseFinding(file) {
    const raw = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
    const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!match) return {error: 'missing or malformed front matter (--- block)'};

    const meta = {};
    let listKey = null;
    for (const line of match[1].split('\n')) {
        if (!line.trim() || line.trim().startsWith('#')) continue;
        const item = line.match(/^\s+-\s+(.*)$/);
        if (item && listKey) {
            meta[listKey].push(unquote(item[1]));
            continue;
        }
        const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
        if (!kv) return {error: `unparseable front matter line: "${line}"`};
        const [, key, value] = kv;
        if (value === '') {
            meta[key] = [];
            listKey = key;
        } else {
            meta[key] = unquote(value);
            listKey = null;
        }
    }

    const sections = {};
    const chunks = match[2].split(/^## /m).slice(1);
    for (const chunk of chunks) {
        const nl = chunk.indexOf('\n');
        const name = (nl === -1 ? chunk : chunk.slice(0, nl)).trim();
        sections[name] = (nl === -1 ? '' : chunk.slice(nl + 1)).trim();
    }
    return {meta, sections};
}

function loadFindings() {
    if (!existsSync(ITEMS_DIR)) return [];
    return readdirSync(ITEMS_DIR)
        .filter((f) => f.endsWith('.md'))
        .sort()
        .map((file) => ({file, ...parseFinding(join(ITEMS_DIR, file))}));
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

function validate(findings) {
    const errors = [];
    const seen = new Map();

    for (const f of findings) {
        const err = (msg) => errors.push(`${f.file}: ${msg}`);
        if (f.error) {
            err(f.error);
            continue;
        }
        const {meta, sections} = f;

        for (const field of REQUIRED_FIELDS) {
            const v = meta[field];
            if (v === undefined || v === '' || (Array.isArray(v) && v.length === 0)) err(`missing required field "${field}"`);
        }

        const idMatch = typeof meta.id === 'string' ? meta.id.match(ID_RE) : null;
        if (meta.id && !idMatch) err(`id "${meta.id}" must match F-<${Object.keys(CATEGORIES).join('|')}>-NNN`);
        if (idMatch) {
            if (f.file !== `${meta.id}.md`) err(`file name must be "${meta.id}.md"`);
            if (meta.category && idMatch[1] !== meta.category) err(`id prefix "${idMatch[1]}" does not match category "${meta.category}"`);
            if (seen.has(meta.id)) err(`duplicate id (also in ${seen.get(meta.id)})`);
            seen.set(meta.id, f.file);
        }

        if (meta.category && !CATEGORIES[meta.category]) err(`unknown category "${meta.category}"`);
        if (meta.severity && !SEVERITIES.includes(meta.severity)) err(`severity must be one of: ${SEVERITIES.join(', ')}`);
        if (meta.status && !STATUSES.includes(meta.status)) err(`status must be one of: ${STATUSES.join(', ')}`);

        for (const field of ['reported', 'updated', 'resolved']) {
            if (meta[field] && !DATE_RE.test(meta[field])) err(`"${field}" must be YYYY-MM-DD`);
        }
        if (DATE_RE.test(meta.reported ?? '') && DATE_RE.test(meta.updated ?? '') && meta.updated < meta.reported) {
            err('"updated" must not be earlier than "reported"');
        }

        for (const name of REQUIRED_SECTIONS) {
            if (!sections[name]) err(`missing or empty section "## ${name}"`);
        }

        const closed = CLOSED_STATUSES.includes(meta.status);
        if (closed && !sections.Resolution) err(`status "${meta.status}" requires a non-empty "## Resolution" section`);
        if (meta.status === 'resolved' && !meta.resolved) err('status "resolved" requires a "resolved" date');
        if (!closed && meta.resolved) err('"resolved" date is only allowed on closed findings');

        if (Array.isArray(meta.locations) && meta.status !== 'resolved' && meta.status !== 'invalid') {
            for (const loc of meta.locations) {
                const path = loc.replace(/:\d+(-\d+)?$/, '');
                if (!existsSync(join(ROOT, path))) err(`location "${loc}" does not exist in the repository`);
            }
        }
    }
    return errors;
}

// ---------------------------------------------------------------------------
// Register generation
// ---------------------------------------------------------------------------

const cell = (s) => String(s).replace(/\|/g, '\\|');
const sevRank = (s) => SEVERITIES.indexOf(s);

/** Renders a Markdown table with padded columns (stable under common Markdown formatters). */
function mdTable(headers, rows) {
    const widths = headers.map((h, i) => Math.max(3, h.length, ...rows.map((r) => r[i].length)));
    const line = (cells) => `| ${cells.map((c, i) => c.padEnd(widths[i])).join(' | ')} |`;
    return [line(headers), `|${widths.map((w) => '-'.repeat(w + 2)).join('|')}|`, ...rows.map(line)].join('\n') + '\n';
}

function table(rows) {
    if (rows.length === 0) return '_None._\n';
    return mdTable(
        ['ID', 'Title', 'Severity', 'Category', 'Status', 'Updated'],
        rows.map(({meta: m}) => [`[${m.id}](findings/items/${m.id}.md)`, cell(m.title), m.severity, CATEGORIES[m.category], m.status, m.updated])
    );
}

function buildRegister(findings) {
    const valid = findings.filter((f) => f.meta);
    const byOrder = (a, b) => sevRank(a.meta.severity) - sevRank(b.meta.severity) || a.meta.id.localeCompare(b.meta.id);
    const open = valid.filter((f) => OPEN_STATUSES.includes(f.meta.status)).sort(byOrder);
    const closed = valid.filter((f) => CLOSED_STATUSES.includes(f.meta.status)).sort(byOrder);

    const count = (pred) => valid.filter(pred).length;
    const sevRow = SEVERITIES.map((s) => String(count((f) => f.meta.severity === s && OPEN_STATUSES.includes(f.meta.status))));

    return `<!-- GENERATED FILE - DO NOT EDIT. Run \`npm run findings:index\` to regenerate. -->

# Findings Register

Single index of all tracked findings for this repository. Each finding lives in its own file under
[\`docs/findings/items/\`](findings/items/). Process, severity definitions and lifecycle are described in
[\`docs/findings/README.md\`](findings/README.md).

## Open findings by severity

${mdTable(SEVERITIES, [sevRow])}
Total: **${valid.length}** (open: ${open.length}, closed: ${closed.length})

## Open

${table(open)}
## Closed

${table(closed)}`;
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

function cmdIndex() {
    const findings = loadFindings();
    const errors = validate(findings);
    if (errors.length) return fail(errors);
    writeFileSync(REGISTER, buildRegister(findings));
    console.log(`Register written: docs/FINDINGS.md (${findings.length} findings)`);
}

function cmdCheck() {
    const findings = loadFindings();
    const errors = validate(findings);
    if (!errors.length) {
        const current = existsSync(REGISTER) ? readFileSync(REGISTER, 'utf8') : '';
        if (current !== buildRegister(findings)) errors.push('docs/FINDINGS.md is out of date - run "npm run findings:index"');
    }
    if (errors.length) return fail(errors);
    console.log(`OK: ${findings.length} findings valid, register up to date.`);
}

function cmdNew([category, severity, ...titleParts]) {
    const title = titleParts.join(' ').trim();
    if (!CATEGORIES[category] || !SEVERITIES.includes(severity) || !title) {
        return fail([`usage: findings new <${Object.keys(CATEGORIES).join('|')}> <${SEVERITIES.join('|')}> "<title>"`]);
    }
    const max = loadFindings()
        .map((f) => f.meta?.id?.match(ID_RE))
        .filter((m) => m && m[1] === category)
        .reduce((n, m) => Math.max(n, Number(m[2])), 0);
    const id = `F-${category}-${String(max + 1).padStart(3, '0')}`;
    const date = new Date().toISOString().slice(0, 10);
    const content = readFileSync(TEMPLATE, 'utf8')
        .replaceAll('{{ID}}', id)
        .replaceAll('{{TITLE}}', title)
        .replaceAll('{{SEVERITY}}', severity)
        .replaceAll('{{CATEGORY}}', category)
        .replaceAll('{{DATE}}', date);
    const target = join(ITEMS_DIR, `${id}.md`);
    if (existsSync(target)) return fail([`${id}.md already exists`]);
    writeFileSync(target, content);
    console.log(`Created docs/findings/items/${id}.md - fill it in, then run "npm run findings:index".`);
}

function fail(errors) {
    for (const e of errors) console.error(`ERROR ${e}`);
    process.exit(1);
}

const [command, ...args] = process.argv.slice(2);
const commands = {new: cmdNew, index: cmdIndex, check: cmdCheck};
if (!commands[command]) fail(['usage: findings <new|index|check>']);
commands[command](args);
