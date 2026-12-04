import {createHash} from 'node:crypto';
import {mkdir, rm, writeFile} from 'node:fs/promises';
import {extname} from 'node:path';
import {PROJECTS} from '../assets/js/config.js';

const API = 'https://api.github.com';
const OUT = new URL('../assets/cache/', import.meta.url);
const REPO_NAME = /^[\w.-]+\/[\w.-]+$/;
const IMAGE = /(!\[[^\]]*]\(\s*)([^)\s]+)|(<img\b[^>]*?\bsrc=["'])([^"']+)/gi;
const IMAGE_EXT = /^\.(png|jpe?g|gif|webp|avif|svg)$/i;
const TOKEN = process.env.GH_TOKEN;

async function gh(path, as = 'json') {
    const headers = {
        'Accept': as === 'json' ? 'application/vnd.github+json' : 'application/vnd.github.raw',
        'User-Agent': 'zanex.dev-sync',
        'X-GitHub-Api-Version': '2022-11-28'
    };

    if (TOKEN) {
        headers.Authorization = `Bearer ${TOKEN}`;
    }

    const res = await fetch(API + path, {headers});
    if (res.status === 404) {
        return null;
    }

    if (!res.ok) {
        throw new Error(`GitHub ${res.status} for ${path}`);
    }

    if (as === 'bytes') {
        return Buffer.from(await res.arrayBuffer());
    }

    return as === 'text' ? res.text() : res.json();
}

function repoPath(src) {
    if (/^([a-z][\w+.-]*:|\/\/|#)/i.test(src)) {
        return null;
    }

    const path = decodeURIComponent(new URL(src, 'https://repo/').pathname.slice(1));
    return IMAGE_EXT.test(extname(path)) ? path : null;
}

async function mirrorImages(repo, md) {
    const files = new Map();
    for (const m of md.matchAll(IMAGE)) {
        const path = repoPath(m[2] ?? m[4]);
        if (path && !files.has(path)) {
            files.set(path, null);
        }
    }

    for (const path of files.keys()) {
        const bytes = await gh(`/repos/${repo}/contents/${encodeURI(path)}`, 'bytes');
        if (!bytes) {
            console.warn(`  missing image ${path}`);
            continue;
        }

        const name = createHash('sha256').update(repo + '/' + path).digest('hex').slice(0, 16);
        const file = `media/${name}${extname(path).toLowerCase()}`;
        await writeFile(new URL(file, OUT), bytes);
        files.set(path, file);
    }

    return md.replace(IMAGE, (all, mdHead, mdSrc, imgHead, imgSrc) => {
        const file = files.get(repoPath(mdSrc ?? imgSrc));
        return file ? (mdHead ?? imgHead) + file : all;
    });
}

async function snapshot(repo) {
    if (!REPO_NAME.test(repo)) {
        throw new Error(`invalid repo name: ${repo}`);
    }

    const meta = await gh(`/repos/${repo}`);
    if (!meta) {
        throw new Error(`${repo} not found (private repo without a token that can read it?)`);
    }

    let readme = await gh(`/repos/${repo}/readme`, 'text');
    let readmePath = null;

    if (readme) {
        if (meta.private) {
            readme = await mirrorImages(repo, readme.replace(/<!--[\s\S]*?-->/g, ''));
        }

        readmePath = `readme/${repo.replace('/', '-')}.md`;
        await writeFile(new URL(readmePath, OUT), readme);
    }

    console.log(`synced ${repo}${meta.private ? ' (private, readme only)' : ''}`);

    if (meta.private) {
        return {private: true, readme: readmePath};
    }

    return {
        description: meta.description,
        languages: (await gh(`/repos/${repo}/languages`)) || {},
        readme: readmePath
    };
}

await rm(OUT, {recursive: true, force: true});
await mkdir(new URL('readme/', OUT), {recursive: true});
await mkdir(new URL('media/', OUT), {recursive: true});

const repos = {};
for (const cfg of PROJECTS) {
    if (cfg.repo) {
        repos[cfg.repo] = await snapshot(cfg.repo);
    }
}

await writeFile(new URL('repos.json', OUT), JSON.stringify({syncedAt: new Date().toISOString(), repos}));
