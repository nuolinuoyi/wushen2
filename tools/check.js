// 内容校验器：静态扫描 world/ 下的脚本，检查引用与结构。
// 用法：node tools/check.js
const fs = require('fs'), p = require('path');
const ROOT = p.join(__dirname, '..', 'world');
let errs = [], warns = [];

function walk(dir) {
    let out = [];
    for (const f of fs.readdirSync(dir)) {
        const fp = p.join(dir, f);
        const st = fs.statSync(fp);
        if (st.isDirectory()) out = out.concat(walk(fp));
        else if (f.endsWith('.js')) out.push(fp);
    }
    return out;
}
const files = walk(ROOT).filter(f => !f.includes('_archive'));
const txt = new Map(files.map(f => [f, fs.readFileSync(f, 'utf8')]));

// 1. id 唯一
const ids = new Map();
for (const [f, s] of txt) {
    const m = /this\.id\s*=\s*"([^"]+)"/.exec(s);
    if (m) {
        if (ids.has(m[1])) errs.push(`id 重复: ${m[1]} (${f} & ${ids.get(m[1])})`);
        else ids.set(m[1], f);
    }
}

// 2. 房间 exits 双向可达
const exits = new Map();
for (const [f, s] of txt) {
    const m = /this\.exits\s*=\s*\{([^}]*)\}/.exec(s);
    if (!m) continue;
    const pairs = [...m[1].matchAll(/(\w+)\s*:\s*"([^"]+)"/g)].map(x => [x[1], x[2]]);
    const own = 'xu/' + (f.includes('/map/xu/') ? p.basename(p.dirname(f)) + '/r' + p.basename(f, '.js').replace('r', '') : '');
    exits.set(own, pairs);
}
const REV = { north: 'south', south: 'north', east: 'west', west: 'east' };
for (const [room, pairs] of exits) {
    for (const [dir, target] of pairs) {
        const back = exits.get(target);
        if (!back) continue; // 野外/城市单向出口不报
        const ok = back.some(([d2, t2]) => t2 === room && d2 === REV[dir]);
        if (!ok) warns.push(`出口不双向: ${room} ${dir}->${target}`);
    }
}

// 3. 引用可解析（equip / book / npc / room path）
const areaFiles = files.filter(f => f.includes('/area/'));
for (const f of areaFiles) {
    const s = txt.get(f);
    const first = /first:\s*"([^"]+)"/.exec(s);
    if (first) {
        const rf = p.join(ROOT, 'map', first[1] + '.js');
        if (!fs.existsSync(rf)) errs.push(`AREA.first 指向不存在的房间: ${f} -> ${first[1]}`);
    }
}

// 4. 装备路径存在（排除 startsWith 前缀判断里的字面量）
const eqRefs = new Set();
for (const [f, s] of txt) {
    for (const line of s.split('\n')) {
        if (line.includes('startsWith')) continue;
        if (/["']eq\/t["']\s*\+/.test(line)) continue; // 拼出来的路径不当字面量看
        for (const m of line.matchAll(/["'](eq\/[a-zA-Z0-9_\/]+)["']/g)) eqRefs.add(m[1]);
    }
}
for (const ref of eqRefs) {
    const fp = p.join(ROOT, 'obj', ref + '.js');
    if (!fs.existsSync(fp)) errs.push(`装备路径不存在: ${ref}`);
}

// 5. 书引用存在（book/book#id）
const bookIds = new Set();
for (const [f, s] of txt) {
    for (const m of s.matchAll(/book\/book#([a-z0-9_]+)/g)) bookIds.add(m[1]);
}
for (const id of bookIds) {
    const found = files.some(f => f.includes('/skill/') && (/this\.id\s*=\s*"([^"]+)"/.exec(txt.get(f))?.[1] === id));
    if (!found) errs.push(`书引用的武录不存在: ${id}`);
}

// 6. upgrade 目标存在且阶位更高
for (const [f, s] of txt) {
    const up = /this\.upgrade\s*=\s*"([^"]*)"/.exec(s);
    if (!up || !up[1]) continue;
    const grade = parseInt(/this\.grade\s*=\s*(\d+)/.exec(s)?.[1] ?? '-1');
    const targetFile = files.find(x => /this\.id\s*=\s*"([^"]+)"/.exec(txt.get(x))?.[1] === up[1]);
    if (!targetFile) { errs.push(`upgrade 目标不存在: ${up[1]} (${f})`); continue; }
    const tg = parseInt(/this\.grade\s*=\s*(\d+)/.exec(txt.get(targetFile))?.[1] ?? '-1');
    if (tg <= grade) errs.push(`upgrade 阶位未提升: ${up[1]} (${grade}->${tg})`);
}

// 7. 语法：内容脚本是一堆字符串拼出来的，引号里塞真换行、漏逗号这类错以前要起服才炸，
//    这里直接拿 vm 过一遍，静态就能拦下来
const vm = require('vm');
for (const [f, s2] of txt) {
    try {
        new vm.Script(s2, { filename: f });
    } catch (e) {
        errs.push(`语法错误: ${e.message} (${p.relative(p.join(__dirname, '..'), f)})`);
    }
}

// 8. 武学 can_enables 必须是 11 武枢之一
const BASES = new Set(['sword', 'blade', 'staff', 'club', 'whip', 'unarmed', 'throwing', 'dodge', 'parry', 'force', 'bite']);
for (const [f, s] of txt) {
    if (!f.includes('/skill/') || f.includes('/base/')) continue;
    const m = /this\.can_enables\s*=\s*\[(.*?)\]/ms.exec(s);
    if (!m) continue;
    for (const b of [...m[1].matchAll(/"([^"]+)"/g)].map(x => x[1])) {
        if (!BASES.has(b)) errs.push(`can_enables 不是武枢: ${b} (${f})`);
    }
}

console.log(`扫描 ${files.length} 个脚本`);
if (warns.length) console.log(`\n警告 ${warns.length} 条：\n` + warns.slice(0, 20).join('\n'));
if (errs.length) {
    console.log(`\n错误 ${errs.length} 条：\n` + errs.slice(0, 40).join('\n'));
    process.exit(1);
}
console.log('\n校验通过');
