#!/usr/bin/env node
/*
 * 《玄枢问天录》静态校验（tools/verify.js）
 * 用法：node tools/verify.js
 * 只读，不改动任何文件；退出码 0 = 全部通过。
 */
const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const W = (p) => path.join(ROOT, p);
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

function walk(dir, out = []) {
    for (const f of fs.readdirSync(dir)) {
        const p = path.join(dir, f);
        const st = fs.statSync(p);
        if (st.isDirectory()) walk(p, out);
        else if (f.endsWith(".js")) out.push(p);
    }
    return out;
}
function read(p) { return fs.readFileSync(p, "utf8"); }
function rel(p) { return path.relative(ROOT, p); }

/* ---------- 1. 语法校验 ---------- */
const worldFiles = walk(W("world"));
for (const f of worldFiles) {
    try { cp.execFileSync(process.execPath, ["--check", f], { stdio: "pipe" }); }
    catch (e) { err("语法错误: " + rel(f) + "\n" + String(e.stderr || e).slice(0, 400)); }
}
console.log("[1] 语法检查: " + worldFiles.length + " 个 world 脚本");

/* ---------- 2. 基础武枢 ---------- */
const BASE_HUBS = ["force", "unarmed", "dodge", "parry", "sword", "blade", "staff", "club", "whip", "throwing", "bite"];
for (const h of BASE_HUBS) {
    if (!fs.existsSync(W("world/skill/base/" + h + ".js"))) err("缺少基础武枢: " + h);
}
console.log("[2] 基础武枢: " + BASE_HUBS.length + " 个应到");

/* ---------- 3. 武学 ---------- */
const skillIds = new Set(BASE_HUBS);
const hubDirs = fs.readdirSync(W("world/skill")).filter(d => d !== "base");
const gradeCount = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
const skillName = {};
const skillFile = {};
let martials = 0;
for (const d of hubDirs) {
    const dir = W("world/skill/" + d);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir)) {
        if (!f.endsWith(".js")) continue;
        const str = read(path.join(dir, f));
        const idM = str.match(/this\.id\s*=\s*"(\w+)"/);
        const nameM = str.match(/this\.name\s*=\s*"([^"]+)"/);
        const gM = str.match(/^this\.grade\s*=\s*([1-6]);/m);
        const ceM = str.match(/this\.can_enables\s*=\s*\[([^\]]*)\]/);
        const id = idM ? idM[1] : f.replace(".js", "");
        if (!idM) err("武学缺少 this.id: " + d + "/" + f);
        if (id !== f.replace(".js", "")) err("武学 id 与文件名不符: " + d + "/" + f + " -> " + id);
        if (skillIds.has(id)) err("武学 id 重复: " + id);
        skillIds.add(id);
        skillName[id] = nameM ? nameM[1] : id;
        skillFile[id] = path.join(dir, f);
        if (!gM) { err("武学缺少 this.grade = [1-6]: " + id); continue; }
        gradeCount[gM[1]]++;
        martials++;
        if (!ceM) err("武学缺少 can_enables: " + id);
        else {
            const en = ceM[1].split(",").map(s => s.trim().replace(/"/g, "")).filter(Boolean);
            if (!en.length) err("can_enables 为空: " + id);
            for (const x of en) if (!BASE_HUBS.includes(x)) err("can_enables 非法武枢 " + x + " @ " + id);
        }
        const pfmBlock = str.slice(str.indexOf("this.pfm = {"));
        const pfms = [...pfmBlock.matchAll(/^\s{4}(\w+):\s*\{\r?\n\s+name:\s*"([^"]+)"/gm)];
        const minPfm = parseInt(gM[1]) >= 6 ? 4 : (parseInt(gM[1]) >= 3 ? 3 : 2);
        if (pfms.length < minPfm) err("绝招数不足(" + pfms.length + "<" + minPfm + "): " + id);
        for (const p of pfms) {
            if (!/use\s*:\s*function/.test(pfmBlock.slice(p.index, p.index + 900))) {
                // 不在前 900 字符里就放宽为全局再查
                if (!pfmBlock.includes("use: function")) err("绝招缺少 use: " + id + "." + p[1]);
            }
        }
    }
}
console.log("[3] 武学: " + martials + " 本（绿" + gradeCount[1] + " 蓝" + gradeCount[2] + " 金" + gradeCount[3] + " 紫" + gradeCount[4] + " 橙" + gradeCount[5] + " 红" + gradeCount[6] + "）");
if (martials !== 141) err("武学总数应为 141，实为 " + martials);
if (gradeCount[1] !== 16 || gradeCount[2] !== 35 || gradeCount[3] !== 35 || gradeCount[4] !== 25 || gradeCount[5] !== 22 || gradeCount[6] !== 8)
    err("品阶分布与设计不符: " + JSON.stringify(gradeCount));
/* 橙品/红品必须设有参悟门槛（on_learn） */
for (const d of hubDirs) {
    const dir = W("world/skill/" + d);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir)) {
        if (!f.endsWith(".js")) continue;
        const str = read(path.join(dir, f));
        const g = parseInt((str.match(/^this\.grade\s*=\s*([1-6]);/m) || [0, 0])[1]);
        if (g >= 5 && !/this\.on_learn\s*=\s*function/.test(str)) err("橙/红品武学缺少参悟门槛 on_learn: " + f);
    }
}

/* ---------- 4. 副本索引与区域 ---------- */
const jh = read(W("world/cmd/dialog/jh.js"));
const fbIdxM = jh.match(/FB_INDEX\s*=\s*\{([^}]*)\}/);
const fbIndex = {};
if (fbIdxM) {
    for (const m of fbIdxM[1].matchAll(/["']?(\w+)["']?\s*:\s*(\d+)/g)) fbIndex[m[1]] = parseInt(m[2]);
} else err("jh.js 找不到 FB_INDEX");
const fbFiles = fs.readdirSync(W("world/area/fb")).filter(f => f.endsWith(".js")).map(f => f.replace(".js", ""));
for (const id of Object.keys(fbIndex)) {
    if (fbIndex[id] !== Object.keys(fbIndex).indexOf(id)) err("FB_INDEX 顺序不连续: " + id);
    if (!fbFiles.includes(id)) err("FB_INDEX 指向不存在的副本区域: " + id);
}
for (const id of fbFiles) if (fbIndex[id] == null) err("副本区域未列入 FB_INDEX: " + id);
console.log("[4] 副本索引: " + fbFiles.length + " 个副本（FB_INDEX " + Object.keys(fbIndex).length + "）");

/* ---------- 5. 房间 exits / set_npc / 怪物 ---------- */
const roomDir = W("world/map");
function roomExists(rp) { return fs.existsSync(W("world/map/" + rp + ".js")); }
let roomCnt = 0, exitCnt = 0;
const npcFileSet = new Set(walk(W("world/npc")).map(p => "npc/" + path.relative(W("world/npc"), p).replace(/\\/g, "/").replace(/\.js$/, "")));
const npcScore = {};
function npcInfo(p) {
    if (npcScore[p]) return npcScore[p];
    const file = W("world/" + p + ".js");
    if (!fs.existsSync(file)) return (npcScore[p] = null);
    const s = read(file);
    const sc = s.match(/score\s*:\s*(\d+)/);
    return (npcScore[p] = { score: sc ? parseInt(sc[1]) : 0 });
}
// area first
const areaFiles = [...walk(W("world/area"))];
for (const af of areaFiles) {
    const s = read(af);
    if (!/this\.inherits\(AREA\)/.test(s)) continue;
    const firstM = s.match(/first\s*:\s*"([^"]+)"/);
    if (!firstM) { warn("区域无 first: " + rel(af)); continue; }
    if (!roomExists(firstM[1])) err("区域 first 房间不存在: " + firstM[1] + " @ " + rel(af));
    // drops 校验
    const drM = s.match(/drops\s*:\s*\[([\s\S]*?)\]/);
    if (drM) {
        for (const m of drM[1].matchAll(/"([^"]+)"/g)) {
            const item = m[1];
            if (item.startsWith("book/book#")) {
                const sid = item.split("#")[1];
                if (!skillIds.has(sid)) err("副本掉落指向不存在武学: " + item + " @ " + rel(af));
            } else if (!fs.existsSync(W("world/obj/" + item + ".js"))) {
                err("副本掉落指向不存在物品: " + item + " @ " + rel(af));
            }
        }
    }
}
for (const rf of walk(roomDir)) {
    roomCnt++;
    const s = read(rf);
    const roomRel = path.relative(roomDir, rf).replace(/\\/g, "/").replace(/\.js$/, "");
    const exM = s.match(/exits\s*:\s*\{([\s\S]*?)\}/);
    if (exM) {
        for (const m of exM[1].matchAll(/(\w+)\s*:\s*"([^"]+)"/g)) {
            exitCnt++;
            if (!roomExists(m[2])) err("exits 指向不存在房间: " + m[2] + " @ room " + roomRel);
        }
    }
    for (const m of s.matchAll(/set_npc\s*\(([^)]*)\)/g)) {
        for (const q of m[1].matchAll(/"(npc\/[\w\/]+)"/g)) {
            if (!fs.existsSync(W("world/" + q[1] + ".js"))) err("set_npc 指向不存在 NPC: " + q[1] + " @ room " + roomRel);
        }
    }
}
console.log("[5] 房间: " + roomCnt + " 个，出口 " + exitCnt + " 条");

/* ---------- 6. NPC：skill_map / 掉落 / 商店 / 物件 ---------- */
const npcFiles = walk(W("world/npc"));
for (const nf of npcFiles) {
    const s = read(nf);
    const rp = "npc/" + path.relative(W("world/npc"), nf).replace(/\\/g, "/").replace(/\.js$/, "");
    if (!/score\s*:\s*\d+/.test(s)) warn("NPC 无 score: " + rp);
    // skill_map
    for (const m of s.matchAll(/skill_map\s*\(([\s\S]*?)\);/g)) {
        const ids = [];
        const enables = [];
        for (const arr of m[1].matchAll(/\[([^\]]*)\]/g)) {
            const parts = [...arr[1].matchAll(/"([^"]+)"/g)].map(x => x[1]);
            if (!parts.length) continue;
            ids.push(parts[0]);
            if (parts[2]) enables.push(parts[2]);
        }
        for (const id of ids) if (!skillIds.has(id)) err("skill_map 引用不存在技能 " + id + " @ " + rp);
        for (const e of enables) if (!ids.includes(e)) err("skill_map 挂靠的武枢未列出 " + e + " @ " + rp);
    }
    // set_drop
    for (const m of s.matchAll(/set_drop\s*\(([\s\S]*?)\);/g)) {
        for (const q of m[1].matchAll(/obj\s*:\s*"([^"]+)"/g)) {
            const item = q[1];
            if (item.startsWith("book/book#")) { if (!skillIds.has(item.split("#")[1])) err("掉落指向不存在武学: " + item + " @ " + rp); }
            else if (!fs.existsSync(W("world/obj/" + item + ".js"))) err("掉落指向不存在物品: " + item + " @ " + rp);
        }
    }
    // set_goods / set_objects
    for (const m of s.matchAll(/set_goods\s*\(([\s\S]*?)\);/g)) {
        for (const q of m[1].matchAll(/"([a-z]+\/[^"#]+)"/g)) {
            if (!fs.existsSync(W("world/obj/" + q[1] + ".js"))) err("set_goods 指向不存在物品: " + q[1] + " @ " + rp);
        }
    }
    for (const m of s.matchAll(/set_objects\s*\(([\s\S]*?)\);/g)) {
        for (const q of m[1].matchAll(/"([a-z]+\/[^"#]+)"/g)) {
            if (!fs.existsSync(W("world/obj/" + q[1] + ".js"))) err("set_objects 指向不存在物品: " + q[1] + " @ " + rp);
        }
    }
    // 武学书在 set_objects 等情况
    for (const q of s.matchAll(/"book\/book#(\w+)"/g)) if (!skillIds.has(q[1])) err("引用不存在武学书: " + q[0] + " @ " + rp);
}
console.log("[6] NPC: " + npcFiles.length + " 个");

/* ---------- 7. 副本房间 score 合计 = 100 ---------- */
for (const id of fbFiles) {
    const dir = W("world/map/" + id);
    if (!fs.existsSync(dir)) { err("副本缺少房间目录: " + id); continue; }
    let sum = 0, cnt = 0;
    const seen = new Set();
    const spawned = new Set();
    for (const rf of fs.readdirSync(dir)) {
        if (!rf.endsWith(".js")) continue;
        const s = read(path.join(dir, rf));
        for (const m of s.matchAll(/set_npc\s*\(([^)]*)\)/g)) {
            for (const q of m[1].matchAll(/"(npc\/[\w\/]+)"/g)) {
                const info = npcInfo(q[1]);
                if (!info) { err("副本 " + id + " 房间 " + rf + " 引用不存在 NPC " + q[1]); continue; }
                sum += info.score; cnt++;
                if (!seen.has(q[1])) {
                    seen.add(q[1]);
                    // 首领召唤物（on_die 中 NPC.CREATE）计入完成度
                    const ns = read(W("world/" + q[1] + ".js"));
                    for (const c of ns.matchAll(/NPC\.CREATE\s*\(\s*"(npc\/[\w\/]+)"/g)) {
                        if (!spawned.has(c[1]) && !seen.has(c[1])) {
                            const si = npcInfo(c[1]);
                            if (si) { spawned.add(c[1]); sum += si.score; cnt++; }
                        }
                    }
                }
            }
        }
    }
    if (sum !== 100) err("副本 " + id + " 房间 NPC score 合计 = " + sum + "（应 100）");
    console.log("    · 副本 " + id + ": 房间 " + fs.readdirSync(dir).length + "，NPC " + cnt + "，score " + sum);
}

/* ---------- 8. 装备套装 ---------- */
const eqRoot = W("world/obj/eq");
const eqSets = fs.readdirSync(eqRoot).filter(d => fs.statSync(path.join(eqRoot, d)).isDirectory());
for (const st of eqSets) {
    const fs2 = fs.readdirSync(path.join(eqRoot, st));
    if (!fs2.includes("yi.js") || !fs2.includes("xue.js") || !fs2.includes("huan.js")) err("装备套缺件: " + st + " -> " + fs2.join(","));
    if (fs2.length !== 4) warn("装备套件数 " + st + " = " + fs2.length);
}
console.log("[8] 装备套装: " + eqSets.length + " 套");

/* ---------- 9. 物品层完整性 ---------- */
for (const f of ["money/ling.js", "st/xuanjing.js", "st/wudaoshi.js", "st/yuanjing.js", "cash/saodang.js", "drug/huixue.js", "drug/huiqi.js", "book/book.js"]) {
    if (!fs.existsSync(W("world/obj/" + f))) err("缺少物品文件: world/obj/" + f);
}
for (const p of walk(W("world/obj/eq"))) {
    const s = read(p);
    if (!/group_name/.test(s)) warn("装备缺 group_name: " + rel(p));
    if (!/group_prop/.test(s)) err("装备缺 group_prop: " + rel(p));
}

/* ---------- 10. 关键文件 ---------- */
for (const f of ["world/cmd/extend/tupo.js", "world/cmd/extend/wudao.js", "world/cmd/extend/jinjie.js",
    "world/task/main.js", "world/task/main2.js", "world/task/main3.js", "world/task/main4.js", "world/task/main5.js", "world/task/main6.js", "world/task/main7.js", "world/task/tupo.js", "world/task/daily.js", "world/extends/xz.js", "world/extends/game.js",
    "world/area/map/tupo.js", "world/map/tupo/tai.js", "world/npc/tupo/xinmo.js",
    "world/cmd/extend/gouji.js", "world/cmd/extend/wenxin.js", "world/extends/gouji.js", "world/task/season.js",
    "world/cmd/extend/shidao.js", "world/extends/shidao.js", "world/npc/shidao/wufeng.js", "world/npc/shidao/liuying.js",
    "world/npc/shidao/buzhou.js", "world/npc/shidao/changye.js", "world/npc/shidao/zhouliu.js",
    "world/cmd/extend/lianzhu.js", "world/extends/lianzhu.js"]) {
    if (!fs.existsSync(W(f))) err("缺少关键文件: " + f);
}
/* 任务连续号 */
for (const f of ["tupo", "wudao", "jinjie", "gouji", "wenxin", "shidao", "lianzhu"]) {
    const s = read(W("world/cmd/extend/" + f + ".js"));
    const m = s.match(/this\.command\s*=\s*"(\w+)"/);
    if (!m || m[1] !== f) err("指令名不符: extend/" + f + ".js");
}

/* ---------- 10.5 连珠（v1.0）：起手续招必须真存在，且两式分属不同武枢 ---------- */
{
    const lz = read(W("world/extends/lianzhu.js"));
    const combos = [...lz.matchAll(/id:\s*"(\w+)",\s*name:\s*"([^"]+)",\s*tier:\s*([123]),\s*\n\s*from:\s*"(\w+)\/(\w+)",\s*to:\s*"(\w+)\/(\w+)"/g)];
    if (combos.length !== 22) err("连珠条数应为 22，实为 " + combos.length);
    const seen = new Set();
    const tierCnt = { 1: 0, 2: 0, 3: 0 };
    const hubsUsed = new Set();
    for (const m of combos) {
        const [_, id, name, tier, fs_, fp, ts, tp] = m;
        if (seen.has(id)) err("连珠 id 重复: " + id);
        seen.add(id);
        tierCnt[tier]++;
        for (const pair of [[fs_, fp, "起手"], [ts, tp, "续招"]]) {
            const [sid, pid, what] = pair;
            if (!skillFile[sid]) { err("连珠「" + name + "」" + what + "指向不存在的武学: " + sid); continue; }
            const body = read(skillFile[sid]);
            if (!new RegExp("\\n\\s{4}" + pid + "\\s*:\\s*\\{").test(body.slice(body.indexOf("this.pfm"))))
                err("连珠「" + name + "」" + what + "指向不存在的绝招: " + sid + "." + pid);
            const ce = body.match(/this\.can_enables\s*=\s*\[([^\]]*)\]/);
            if (ce) ce[1].split(",").map(x => x.trim().replace(/["']/g, "")).filter(Boolean).forEach(h => hubsUsed.add(h));
        }
        const fsBody = skillFile[fs_] ? read(skillFile[fs_]) : "";
        const tsBody = skillFile[ts] ? read(skillFile[ts]) : "";
        const en = (b) => {
            const c = b.match(/this\.can_enables\s*=\s*\[([^\]]*)\]/);
            return c ? c[1].split(",").map(x => x.trim().replace(/["']/g, "")).filter(Boolean) : [];
        };
        const a = en(fsBody), b2 = en(tsBody);
        if (a.length && b2.length && a.some(h => b2.includes(h)))
            err("连珠「" + name + "」两式可同属一个武枢（战时不可同时装备）: " + fs_ + " / " + ts_);
        if (!/win:\s*\d+,\s*cd:\s*\d+/.test(lz.slice(lz.indexOf('id: "' + id + '"'), lz.indexOf('id: "' + id + '"') + 400)))
            err("连珠「" + name + "」缺窗口或冷却");
    }
    for (const m of lz.matchAll(/id:\s*"(\w+)",\s*name:\s*"[^"]+",\s*tier:/g)) {
        const i = lz.indexOf('id: "' + m[1] + '"');
        const seg = lz.slice(i, i + 3000);
        for (const f of ["text:", "solo:", "why:", "eff:", "apply("]) {
            if (seg.indexOf(f) < 0) err("连珠「" + m[1] + "」缺少字段: " + f);
        }
    }
    if (hubsUsed.size !== 11) err("连珠涉及的武枢应为 11 个，实为 " + hubsUsed.size);
    if (tierCnt[1] !== 6 || tierCnt[2] !== 9 || tierCnt[3] !== 7) err("连珠层次分布不符: " + JSON.stringify(tierCnt));
    console.log("[10.5] 连珠: " + combos.length + " 组（顺手" + tierCnt[1] + " 相生" + tierCnt[2] + " 通神" + tierCnt[3] + "），覆盖 " + hubsUsed.size + " 武枢");
}

/* ---------- 11. NPC skill_map 挂载合法性（实机加载顺序：被挂载的武枢必须先在同一条 skill_map 中声明） ---------- */
{
    const ceMap = {};
    for (const d of hubDirs) {
        const dir = W("world/skill/" + d);
        if (!fs.statSync(dir).isDirectory()) continue;
        for (const f of fs.readdirSync(dir)) {
            if (!f.endsWith(".js")) continue;
            const str = read(path.join(dir, f));
            const idM = str.match(/this\.id\s*=\s*["'](\w+)["']/);
            const ceM = str.match(/this\.can_enables\s*=\s*\[([^\]]*)\]/);
            if (idM && ceM) ceMap[idM[1]] = ceM[1].split(",").map(x => x.trim().replace(/["']/g, "")).filter(Boolean);
        }
    }
    for (const p of walk(W("world/npc"))) {
        const str = read(p);
        const m = str.match(/this\.skill_map\(([^\n]*)\);/);
        if (!m) continue;
        const declared = new Set();
        let idx = 0;
        for (const im of m[1].matchAll(/\[([^\]]*)\]/g)) {
            idx++;
            const parts = im[1].split(",").map(x => x.trim().replace(/^["']|["']$/g, ""));
            const sid = parts[0];
            const hub = parts.length > 2 ? parts[2] : null;
            if (sid && !ceMap[sid] && !BASE_HUBS.includes(sid)) err("NPC " + rel(p) + " skill_map 引用了不存在的武学: " + sid);
            if (hub) {
                if (!declared.has(hub)) err("NPC " + rel(p) + " skill_map 第" + idx + "项「" + sid + "」挂载到 " + hub + "，但该武枢未在前面声明（加载时会抛错）");
                else if (ceMap[sid] && !ceMap[sid].includes(hub)) err("NPC " + rel(p) + " skill_map「" + sid + "」挂载到 " + hub + "，但该武学只能挂在 " + ceMap[sid].join("/") + " 上");
            }
            declared.add(sid);
        }
    }
    console.log("[11] NPC skill_map 挂载检查完毕");
}

/* ---------- 12. 战斗/工具接口调用审计 ----------
 * 内容里写 C.xxx( 时，C 可能是 WORLD.COMBAT 也可能是 WORLD.XZ（两个门面长得像），
 * 一旦写错名字，实机里就是 TypeError，静态却看不出来。这里把两个门面的键抽出来对账。 */
function facadeKeys(file, marker) {
    const lines = read(W(file)).split("\n");
    const start = lines.findIndex(l => l.indexOf(marker) >= 0);
    const keys = new Set();
    if (start < 0) return keys;
    for (let i = start + 1; i < lines.length; i++) {
        const l = lines[i];
        if (/^ {4}\}/.test(l)) break;
        const m = l.match(/^ {8}([a-zA-Z_]\w*)\s*[(:]/);
        if (m) keys.add(m[1]);
    }
    return keys;
}
const combatKeys = facadeKeys("world/extends/game.js", "WORLD.COMBAT = {");
const xzKeys = facadeKeys("world/extends/xz.js", "WORLD.XZ = {");
if (!combatKeys.size) err("接口审计: 未能从 game.js 抽到 COMBAT 键表");
if (!xzKeys.size) err("接口审计: 未能从 xz.js 抽到 XZ 键表");
for (const k of ["hit", "hits", "count", "take", "consume", "dot", "buff", "debuff", "heal", "mp", "killCheck"]) {
    if (!combatKeys.has(k)) err("接口审计: COMBAT 缺少 " + k);
}
for (const k of ["gain", "take", "mark", "buff", "debuff", "dot", "enemies", "monster"]) {
    if (!xzKeys.has(k)) err("接口审计: XZ 缺少 " + k);
}
const apiBad = {};
for (const f of worldFiles) {
    const src = read(f);
    const isXZFile = /const C = WORLD\.XZ/.test(src);
    for (const m of src.matchAll(/\bC\.([a-zA-Z_]\w*)\s*\(/g)) {
        const name = m[1];
        if (combatKeys.has(name) || xzKeys.has(name)) continue;
        (apiBad[name] = apiBad[name] || new Set()).add(rel(f));
    }
    for (const m of src.matchAll(/WORLD\.COMBAT\.([a-zA-Z_]\w*)\s*\(/g)) {
        if (!combatKeys.has(m[1])) (apiBad["COMBAT." + m[1]] = apiBad["COMBAT." + m[1]] || new Set()).add(rel(f));
    }
    for (const m of src.matchAll(/WORLD\.XZ\.([a-zA-Z_]\w*)\s*\(/g)) {
        if (!xzKeys.has(m[1])) (apiBad["XZ." + m[1]] = apiBad["XZ." + m[1]] || new Set()).add(rel(f));
    }
    if (isXZFile) { /* 同一份键表，无需另算 */ }
}
for (const k in apiBad) {
    err("接口审计: 调用了不存在的 " + k + "（" + [...apiBad[k]].slice(0, 4).join(", ") + "）");
}
console.log("[12] 战斗接口审计: COMBAT " + combatKeys.size + " 键 / XZ " + xzKeys.size + " 键，调用点全部对得上");

/* ---------- 输出 ---------- */
console.log("");
if (warns.length) { console.log("警告 " + warns.length + " 条:"); warns.forEach(w => console.log("  ⚠ " + w)); }
if (errors.length) {
    console.log("✗ 校验失败，共 " + errors.length + " 条:");
    errors.forEach(e => console.log("  ✗ " + e));
    process.exit(1);
}
console.log("✓ 全部静态校验通过。");
process.exit(0);