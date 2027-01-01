#!/usr/bin/env node
/**
 * Visual-test checker.
 *
 * Compiles the SCSS entry points in memory and verifies that the pages under `visual-tests/` still match the library:
 *   - every class used in a page is defined in the stylesheet(s) the page links (catches renamed / removed classes)
 *   - local links, scripts, stylesheets and images resolve
 *   - basic page hygiene (charset, lang, viewport, title)
 *   - closing tags are complete and every <template> is closed
 *   - every page is listed in the sidebar menu, Shared/assets/js/sidebar.js (warning)
 *
 * Usage:
 *   npm run check:visual                  check, exit code 1 on errors
 *   npm run check:visual -- --coverage    also list library classes that no page uses
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath, pathToFileURL} from 'node:url';
import postcss from 'postcss';
import * as sass from 'sass';

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES_DIR = 'visual-tests';
const SIDEBAR = 'visual-tests/Shared/assets/js/sidebar.js';

// Folders (relative to PAGES_DIR) that are not checked. Shared holds partials.
const EXCLUDE_DIRS = ['Shared'];

// A linked stylesheet whose file name is a key here is compiled from the given SCSS entry instead of being read.
const SCSS_ENTRIES = {
    'lootstrap.css': 'scss/lootstrap.scss',
    'lootstrap-basic.css': 'scss/lootstrap-basic.scss',
};

// Classes that come from outside the library (icon fonts, syntax highlighter, ...).
const IGNORED_CLASSES = [/^fa[srbld]?(-|$)/, /^language-/, /^token$/, /^line-numbers$/];

const args = new Set(process.argv.slice(2));
const COVERAGE = args.has('--coverage');

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const rel = (file) => path.relative(ROOT, file).split(path.sep).join('/');
const isExternal = (url) => /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(url);

function listPages(dir) {
    const result = [];
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
        const full = path.join(dir, entry.name);
        const relative = path.relative(path.join(ROOT, PAGES_DIR), full).split(path.sep).join('/');

        if (entry.isDirectory()) {
            if (EXCLUDE_DIRS.includes(relative)) continue;
            result.push(...listPages(full));
        } else if (entry.name.endsWith('.html')) {
            result.push(full);
        }
    }
    return result.sort();
}

/** Class names defined in a CSS string (selectors only, so values such as url(a.png) are ignored). */
function definedClasses(css) {
    const classes = new Set();
    postcss.parse(css).walkRules((rule) => {
        const selector = rule.selector.replace(/\[[^\]]*]/g, '');
        for (const match of selector.matchAll(/\.((?:\\.|[A-Za-z_-])(?:\\.|[\w-])*)/g)) {
            classes.add(match[1].replace(/\\(.)/g, '$1'));
        }
    });
    return classes;
}

const cssCache = new Map();

function stylesheetClasses(href, pageDir) {
    const name = path.posix.basename(href.split(/[?#]/)[0]);
    const key = SCSS_ENTRIES[name] ?? href;

    if (!cssCache.has(key)) {
        let css = null;

        if (SCSS_ENTRIES[name]) {
            css = sass.compile(path.join(ROOT, SCSS_ENTRIES[name]), {logger: sass.Logger.silent}).css;
        } else {
            const file = resolveLocal(href, pageDir);
            if (file && fs.statSync(file).isFile()) css = fs.readFileSync(file, 'utf8');
        }
        cssCache.set(key, css === null ? null : definedClasses(css));
    }
    return cssCache.get(key);
}

/**
 * Resolves a local URL to a path on disk, or null.
 * Root-relative URLs are resolved against the repository root; a leading folder that does not exist there
 * (for example the project name used by an IDE web server, `/Lootstrap/...`) is dropped.
 */
function resolveLocal(url, pageDir) {
    const clean = decodeURIComponent(url.split(/[?#]/)[0]);
    if (!clean) return null;

    if (clean.startsWith('/')) {
        const candidates = [clean.slice(1), clean.split('/').slice(2).join('/')];
        for (const candidate of candidates) {
            const full = path.join(ROOT, candidate);
            if (candidate && fs.existsSync(full)) return full;
        }
        return null;
    }

    const full = path.resolve(pageDir, clean);
    return fs.existsSync(full) ? full : null;
}

// ---------------------------------------------------------------------------
// Page analysis
// ---------------------------------------------------------------------------

function analyzePage(file) {
    const source = fs.readFileSync(file, 'utf8');
    const dir = path.dirname(file);
    const errors = [];
    const warnings = [];

    const inlineCss = [...source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');

    // Markup without comments, scripts, styles and code samples.
    const markup = source
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<script\b[\s\S]*?<\/script>/gi, (m) => m.match(/^<script\b[^>]*>/i)[0] + '</script>')
        .replace(/<style\b[\s\S]*?<\/style>/gi, '')
        .replace(/<pre\b[\s\S]*?<\/pre>/gi, '');

    // --- broken tags: a closing tag without ">" swallows the next one, which can hide the rest of the page
    // Comments, scripts and styles are blanked line by line, so that the reported line numbers stay right.
    const tags = source.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, (m) => m.replace(/[^\n]/g, ' '));
    for (const match of tags.matchAll(/<\/([a-zA-Z][\w-]*)(?![\w-])(?!\s*>)/g)) {
        const line = tags.slice(0, match.index).split('\n').length;
        errors.push(`line ${line}: closing tag </${match[1]} has no ">"`);
    }
    const opened = tags.match(/<template\b/gi)?.length ?? 0;
    const closed = tags.match(/<\/template\s*>/gi)?.length ?? 0;
    if (opened !== closed) errors.push(`${opened} <template> tags but ${closed} </template>`);

    // --- hygiene
    if (!/<html\b[^>]*\blang=/i.test(markup)) errors.push('missing <html lang>');
    if (!/<meta\s+charset=/i.test(markup)) errors.push('missing <meta charset>');
    if (!/<meta\s+name=["']viewport["']/i.test(markup)) errors.push('missing <meta name="viewport"> (responsive tests are misleading without it)');
    const title = markup.match(/<title>([\s\S]*?)<\/title>/i)?.[1].trim();
    if (!title || title.toLowerCase() === 'title') errors.push('missing or placeholder <title>');

    // --- references
    const stylesheets = [];
    const references = [];
    for (const match of markup.matchAll(/<(link|script|img|a)\b([^>]*)>/gi)) {
        const tag = match[1].toLowerCase();
        // plain attributes only: bound ones such as :src or [href] hold expressions, not paths
        const attr = match[2].match(tag === 'link' || tag === 'a' ? /(?:^|\s)href\s*=\s*["']([^"']*)["']/i : /(?:^|\s)src\s*=\s*["']([^"']*)["']/i);
        if (!attr || !attr[1] || isExternal(attr[1]) || /^(?:javascript|mailto|data):/i.test(attr[1])) continue;

        if (tag === 'link' && /\brel\s*=\s*["']stylesheet["']/i.test(match[2])) stylesheets.push(attr[1]);
        references.push({tag, url: attr[1]});
    }

    for (const {tag, url} of references) {
        if (resolveLocal(url, dir)) continue;

        const built = /^\/?(?:\.\.\/)*dist\//.test(url);
        if (built) warnings.push(`build output not found: ${url} (run "npm run dist")`);
        else if (tag === 'a') warnings.push(`dead link: ${url}`);
        else errors.push(`unresolved ${tag === 'link' ? 'stylesheet' : tag}: ${url}`);
    }

    // --- classes
    let known = new Set();
    try {
        known = definedClasses(inlineCss || '/**/');
    } catch (error) {
        // report it for this page and keep checking the others
        errors.push(`cannot parse inline <style>: ${error.reason ?? error.message}`);
    }
    let unknownCss = false;
    for (const href of stylesheets) {
        const classes = stylesheetClasses(href, dir);
        if (classes) classes.forEach((c) => known.add(c));
        else unknownCss = true;
    }

    const used = new Set();
    for (const match of markup.matchAll(/\sclass\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
        for (const name of (match[1] ?? match[2]).split(/\s+/).filter(Boolean)) {
            if (/[{}<>$[\]]/.test(name) || IGNORED_CLASSES.some((re) => re.test(name))) continue;
            used.add(name);
        }
    }

    const unknown = [...used].filter((name) => !known.has(name)).sort();
    if (unknown.length) errors.push(`classes not defined in the linked stylesheets: ${unknown.join(', ')}`);
    if (unknownCss) warnings.push('a linked local stylesheet could not be read; class check for this page is incomplete');

    return {file, errors, warnings, used, stylesheets};
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

const pages = listPages(path.join(ROOT, PAGES_DIR)).map(analyzePage);

// Reachability from the sidebar. The menu is data in a browser script, so run it and ask it for its links.
if (fs.existsSync(path.join(ROOT, SIDEBAR))) {
    const file = path.join(ROOT, SIDEBAR);
    const menu = vm.createContext({URL, window: {}, document: {currentScript: {src: pathToFileURL(file).href}}});
    vm.runInContext(fs.readFileSync(file, 'utf8'), menu, {filename: file});

    const linked = new Set(
        menu.TreeItems.flatMap((item) => (item.Children ?? []).map((child) => menu.GetTreeItemUrl(item, child)))
            .filter(Boolean)
            .map((url) => fileURLToPath(new URL(url, 'file:///')))
    );
    for (const page of pages) {
        const name = path.basename(page.file);
        if (name === 'index.html' || name.startsWith('_') || linked.has(page.file)) continue;
        page.warnings.push('not listed in the sidebar menu');
    }
}

let errorCount = 0;
let warningCount = 0;
for (const page of pages) {
    errorCount += page.errors.length;
    warningCount += page.warnings.length;
    if (!page.errors.length && !page.warnings.length) continue;

    console.log(rel(page.file));
    for (const message of page.errors) console.log(`  error    ${message}`);
    for (const message of page.warnings) console.log(`  warning  ${message}`);
}

console.log(`\n${pages.length} pages checked: ${errorCount} error(s), ${warningCount} warning(s).`);

// ---------------------------------------------------------------------------
// Coverage
// ---------------------------------------------------------------------------

if (COVERAGE) {
    const defined = cssCache.get(SCSS_ENTRIES['lootstrap.css']);
    if (defined) {
        const used = new Set(pages.flatMap((page) => [...page.used]));
        const unused = [...defined].filter((name) => !used.has(name));

        const groups = new Map();
        for (const name of defined) {
            const group = name.split('-')[0];
            const entry = groups.get(group) ?? {total: 0, unused: 0};
            entry.total++;
            if (!used.has(name)) entry.unused++;
            groups.set(group, entry);
        }

        console.log(`\nCoverage (lootstrap.css): ${defined.size - unused.length} of ${defined.size} classes appear in a checked page.`);
        console.log('Class groups by number of classes no page uses (group = text before the first "-"):');
        [...groups.entries()]
            .filter(([, v]) => v.unused > 0)
            .sort((a, b) => b[1].unused - a[1].unused || a[0].localeCompare(b[0]))
            .slice(0, 25)
            .forEach(([group, v]) => console.log(`  ${group.padEnd(24)} ${String(v.unused).padStart(4)} / ${v.total}`));
    } else {
        console.log('\nCoverage skipped: no checked page links lootstrap.css.');
    }
}

process.exit(errorCount ? 1 : 0);
