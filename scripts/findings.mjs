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
}