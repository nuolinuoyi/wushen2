"use strict";
// 离线全量世界校验：加载 os + world 资源，遍历副本房间/NPC/物品引用与数值区间。
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');

globalThis['__PATH'] = {
    BASE: path.join(ROOT, 'os/'),
    WORLD: path.join(ROOT, 'world/'),
    COMMAND: path.join(ROOT, 'world/cmd/'),
    SKILL: path.join(ROOT, 'world/skill/'),
    MAP: path.join(ROOT, 'world/map/'),
    NPC: path.join(ROOT, 'world/npc/'),
    OBJ: path.join(ROOT, 'world/obj/'),
    TASK: path.join(ROOT, 'world/task/'),
    AREA: path.join(ROOT, 'world/area/'),
    FAMILY: path.join(ROOT, 'world/family/'),
    EXTENDS: path.join(ROOT, 'world/extends/'),
    DATA: path.join(ROOT, 'data/'),
    DEF_DATA: path.join(ROOT, 'data/def/')
};
require('dotenv').config({ path: path.join(ROOT, '.env') });
globalThis['__CONFIG'] = require(path.join(ROOT, 'config'));

function readdirRequire(dir) {
    for (const f of fs.readdirSync(dir)) {
        const fp = path.join(dir, f);
        if (fs.statSync(fp).isDirectory()) readdirRequire(fp);
        else if (f.endsWith('.js')) require(fp);
    }
}
readdirRequire(__PATH.BASE);

const S = lv => Math.pow(1.75, lv / 500);
const P = lv => 20 + 32.8 * S(lv);
const errs = [], warns = [];

function loadAll(base, dir) {
    if (!fs.existsSync(dir)) return;
    for (const f of fs.readdirSync(dir)) {
        const fp = path.join(dir, f);
        if (fs.statSync(fp).isDirectory()) { loadAll(base, fp); continue; }
        if (!f.endsWith('.js')) continue;
        const fname = fp.replace(base, '').replace(/\.js$/, '').replace(/\\/g, '/');
        try { BASE.CREATE(base, fname); } catch (e) { errs.push(`加载失败 ${fname}: ${e.message}`); }
    }
}
loadAll(__PATH.EXTENDS, __PATH.EXTENDS);
loadAll(__PATH.COMMAND, __PATH.COMMAND);
loadAll(__PATH.FAMILY, __PATH.FAMILY);
loadAll(__PATH.OBJ, __PATH.OBJ);
loadAll(__PATH.AREA, __PATH.AREA);
loadAll(__PATH.SKILL, __PATH.SKILL);
loadAll(__PATH.MAP, __PATH.MAP);
loadAll(__PATH.TASK, __PATH.TASK);

// 1. 副本房间 / exits / npc 引用
for (const area of WORLD.AREAS) {
    if (!area.is_copy) continue;
    if (!area.first || !ROOM.Get(area.first)) errs.push(`${area.id}: first 房间不存在 ${area.first}`);
    for (const m of (area.map || [])) {
        const rm = ROOM.Get(m.id);
        if (!rm) { errs.push(`${area.id}: 地图房间不存在 ${m.id}`); continue; }
        const src = fs.readFileSync(path.join(__PATH.MAP, m.id + '.js'), 'utf8');
        for (const ex of Object.values(rm.exits || {})) {
            if (typeof ex === 'string' && !ROOM.Get(ex)) errs.push(`${area.id}: 房间 ${m.id} 出口指向不存在房间 ${ex}`);
        }
        for (const mm of src.matchAll(/set_npc\(\s*["']([^"']+)["']/g)) {
            const npc = mm[1];
            try { NPC.GET(npc); } catch (e) { errs.push(`${area.id}: ${m.id} NPC 不存在 ${npc}`); }
        }
    }
}

// 2. NPC 数值区间（按 sim 预算）
const BUDGET = { m: [9, 0.20], e: [16, 0.21], g: [24, 0.22], b: [32, 0.23] };
for (const [p, npc] of WORLD.NPC_STROE) {
    if (!npc || npc.level == null) continue;
    if (!p.startsWith('xu/')) continue; // 城市剧情 NPC 不参与战斗预算
    if (p === 'xu/shabei') continue; // 落砂坳是手写样板，单独调过
    const base = P(npc.level);
    const gj = npc.prop?.gj ?? 0, hp = npc.max_hp ?? 0;
    // 四档：首领看路径，精英/守关看称号，剩下的算普通
    let kind = 'm';
    if (p.endsWith('boss')) kind = 'b';
    else if (/守关/.test(npc.title || '')) kind = 'g';
    else if (/精英/.test(npc.title || '')) kind = 'e';
    const [hpb, gjb] = BUDGET[kind];
    // 血量应在 base*hpb 的 0.6~1.6 倍内
    const hpLo = base * hpb * 0.6, hpHi = base * hpb * 1.6;
    if (hp < hpLo || hp > hpHi) warns.push(`${p} 血量 ${hp} 偏离基准(${base*hpb|0})`);
    const gjLo = base * gjb * 0.6, gjHi = base * gjb * 1.6;
    if (gj < gjLo || gj > gjHi) warns.push(`${p} 攻击 ${gj} 偏离基准(${base*gjb|0})`);
}

console.log(`AREA ${WORLD.AREAS.length}  ROOM ${Object.keys(WORLD.ROOMS).length}  NPC_STORE ${WORLD.NPC_STROE.size}`);
if (warns.length) console.log(`\n警告 ${warns.length} 条：\n` + warns.slice(0, 30).join('\n'));
if (errs.length) { console.log(`\n错误 ${errs.length} 条：\n` + errs.slice(0, 40).join('\n')); process.exit(1); }
console.log('\n世界校验通过');
process.exit(0);
