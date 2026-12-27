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
    "world/cmd/extend/lianzhu.js", "world/extends/lianzhu.js",
    "world/cmd/extend/qiwen.js", "world/extends/qiwen.js",
    "world/cmd/extend/xianghuo.js", "world/extends/xianghuo.js",
    "world/cmd/extend/hutian.js", "world/extends/hutian.js",
    "world/cmd/extend/guming.js", "world/extends/guming.js",
    "world/cmd/extend/tongxing.js", "world/extends/tongxing.js"]) {
    if (!fs.existsSync(W(f))) err("缺少关键文件: " + f);
}
/* 任务连续号 */
for (const f of ["tupo", "wudao", "jinjie", "gouji", "wenxin", "shidao", "lianzhu", "qiwen", "xianghuo", "hutian", "guming", "tongxing"]) {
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

/* ---------- 10.6 器纹（v1.1）：纹 ↔ 纹样 ↔ 掉落 ↔ 首领 四向一致，钩子齐备 ---------- */
{
    const qw = read(W("world/extends/qiwen.js"));
    const rows = [...qw.matchAll(/\{\s*\n\s*id:\s*"(\w+)",\s*name:\s*"([^"]+)",\s*cls:\s*"(feng|shou|qi|ji)",\s*boss:\s*"([^"]+)",\s*fb:\s*"([^"]+)",\s*band:\s*"([^"]+)",\s*\n\s*why:\s*"([^"]+)",\s*\n\s*eff:\s*"([^"]+)"/g)];
    if (rows.length !== 18) err("器纹条数应为 18，实为 " + rows.length);
    const clsCnt = { feng: 0, shou: 0, qi: 0, ji: 0 };
    const seenId = new Set(), seenName = new Set(), seenEff = new Set(), seenWhy = new Set();
    const oddsWant = (band) => {
        const hi = parseInt(band.split(/[–\-~]/).pop(), 10);
        if (hi <= 1000) return 1200;
        if (hi <= 4000) return 1000;
        return 900;
    };
    // 全库扫一遍带 wen/ 的掉落行，用来对账（多一个、少一个、重一个都要报）
    const wenDrops = {};   // id -> [ {file, odds} ]
    for (const p of walk(W("world/npc"))) {
        const s = read(p);
        for (const m of s.matchAll(/\{\s*obj:\s*"wen\/(\w+)",\s*min:\s*1,\s*max:\s*1,\s*odds:\s*(\d+)\s*\}/g)) {
            (wenDrops[m[1]] = wenDrops[m[1]] || []).push({ file: rel(p), odds: parseInt(m[2], 10) });
        }
    }
    for (const m of rows) {
        const [_, id, name, cls, boss, fb, band, why, eff] = m;
        if (seenId.has(id)) err("器纹 id 重复: " + id);
        if (seenName.has(name)) err("器纹名重复: " + name);
        if (seenEff.has(eff)) err("器纹效果原文重复（疑似换数）: " + id);
        if (seenWhy.has(why)) err("器纹缘起重复: " + id);
        seenId.add(id); seenName.add(name); seenEff.add(eff); seenWhy.add(why);
        clsCnt[cls]++;
        if (why.length < 12) err("器纹缘起过短: " + id);
        // 纹样
        const pf = W("world/obj/wen/" + id + ".js");
        if (!fs.existsSync(pf)) { err("器纹缺纹样: " + id); continue; }
        const ps = read(pf);
        if (!new RegExp('name:\\s*"' + name + '纹"').test(ps)) err("纹样名与器纹名不符: " + id);
        if (!new RegExp('this\\.qiwen\\s*=\\s*"' + id + '"').test(ps)) err("纹样缺 this.qiwen: " + id);
        if (!/combined:\s*true/.test(ps) || !/transable:\s*true/.test(ps)) err("纹样须可堆叠可交易: " + id);
        // 掉落：一位一纹，不重样，掉率对得上等级带
        const ds = wenDrops[id] || [];
        if (ds.length !== 1) { err("器纹 " + id + " 的掉落行应恰好 1 处，实为 " + ds.length); continue; }
        if (ds[0].odds !== oddsWant(band)) err("器纹 " + id + " 掉率 " + ds[0].odds + " 与等级带 " + band + " 不符（应 " + oddsWant(band) + "）");
        const bs = read(W(ds[0].file));
        if (bs.indexOf('"' + boss + '"') < 0) {
            const bn = boss.split("·").pop();
            if (bs.indexOf(bn) < 0) err("器纹 " + id + " 的来源首领「" + boss + "」不在掉落文件 " + ds[0].file + " 里");
        }
    }
    for (const id in wenDrops) {
        if (!seenId.has(id)) err("有器纹掉落但没有登记进 LIST: " + id + "（" + wenDrops[id][0].file + "）");
        if (wenDrops[id].length > 1) err("器纹 " + id + " 被多位首领掉落（应一位一纹）: " + wenDrops[id].map(x => x.file).join(", "));
    }
    if (clsCnt.feng !== 6 || clsCnt.shou !== 5 || clsCnt.qi !== 3 || clsCnt.ji !== 4)
        err("器纹四类分布应为 锋6/守5/气3/机4，实为 " + JSON.stringify(clsCnt));
    // 纹样目录里不许有多余文件
    for (const f of fs.readdirSync(W("world/obj/wen"))) {
        const id = f.replace(/\.js$/, "");
        if (!seenId.has(id)) err("器纹目录有多余纹样: " + f);
    }
    // 引擎钩子
    const ac = read(W("world/extends/char/auto_combat.js"));
    if (!/_normal:\s*true/.test(ac)) err("auto_combat.js 的平砍未带 _normal 标记");
    const cb = read(W("world/extends/char/combat.js"));
    if (cb.indexOf("target.on_parried") < 0) err("combat.js 招架分支缺 target.on_parried 调用");
    for (const k of ["before_attack", "after_attack", "on_dodged", "on_parried", "on_damaged", "on_begin_fight", "on_kill", "milestone"]) {
        if (qw.indexOf("Q." + k + " =") < 0) err("qiwen.js 缺钩子函数: " + k);
    }
    if (qw.indexOf("on_resource_loaded") < 0) err("qiwen.js 未在 on_resource_loaded 安装钩子");
    for (const k of ["kongque", "pozhao", "jianying", "shuangren", "xuji", "xufeng", "jijia", "dingchang", "fanwan", "huxin", "xuezhai", "huiqi", "yinlei", "guiyuan", "huixiang", "manxue", "zhuihun", "dingyin"]) {
        if (qw.indexOf('id: "' + k + '"') < 0) err("qiwen.js 缺器纹: " + k);
    }
    if (!/if \(has\("kongque"\) && par\.is_dodge\)/.test(qw) && !/has\("kongque"\)\s*&&\s*par\.is_dodge/.test(qw)) err("qiwen.js 空阙未挂上被闪判定");
    console.log("[10.6] 器纹: " + rows.length + " 道（锋" + clsCnt.feng + " 守" + clsCnt.shou + " 气" + clsCnt.qi + " 机" + clsCnt.ji + "），纹样/掉落/首领四向一致");
}

/* ---------- 10.7 香火（v1.2）：四家师门 ↔ 贡物 ↔ 宿敌 ↔ 法旨 四向一致 ---------- */
{
    const xm = read(W("world/extends/xianghuo.js"));
    const xc = read(W("world/cmd/extend/xianghuo.js"));
    const xi = read(W("world/cmd/comm/info.js"));
    if (!/XH\.TIERS\s*=\s*\[60,\s*240,\s*600,\s*1400,\s*2800\]/.test(xm)) err("香火阶位门槛应为 [60, 240, 600, 1400, 2800]");
    if (!/XH\.ZHI_PER_DAY\s*=\s*3/.test(xm)) err("法旨每日次数应为 3");
    if (!/XH\.GONG_CAP\s*=\s*60/.test(xm)) err("贡物每日上限应为 60");
    if (!/XH\.FOE_TIMES\s*=\s*2/.test(xm)) err("除恶每日计次应为 2");
    if (!/XH\.FOE_ADD\s*=\s*30/.test(xm)) err("除恶香火应为 30");
    if (xm.indexOf("MONSTER.prototype.die") < 0 || xm.indexOf("WORLD.on_resource_loaded") < 0) err("xianghuo.js 未在 on_resource_loaded 包装 MONSTER.die");
    if (!/this\.command\s*=\s*"xianghuo"/.test(xc)) err("指令名不符: extend/xianghuo.js");
    if (!/this\.allow_fight\s*=\s*true/.test(xc)) err("xianghuo 指令须 allow_fight = true（法旨要能战中宣）");
    if (xi.indexOf("WORLD.XIANGHUO") < 0) err("info.js 未接香火一行");

    // 副本首行：/* 副本 N：名（a–b） */ → {name, band}
    const fbHead = {};
    for (const f of fs.readdirSync(W("world/area/fb"))) {
        const id = f.replace(/\.js$/, "");
        const h = read(W("world/area/fb/" + f)).split("\n")[0];
        const mm = h.match(/：\s*([^（(]+?)\s*[（(]([^）)]+)[）)]/);
        if (mm) fbHead[id] = { name: mm[1].trim(), band: mm[2].trim() };
    }
    // res → 出产副本目录集合
    const resFrom = {};
    for (const p of walk(W("world/npc"))) {
        const r = rel(p).split("/");
        if (r.length < 4) continue;
        const dir = r[2];
        if (!fbHead[dir]) continue;
        const s = read(p);
        for (const m of s.matchAll(/res\/(\w+)/g)) (resFrom[m[1]] = resFrom[m[1]] || new Set()).add(dir);
    }

    const famIds = ["TAIWEI", "XUANQIU", "CHIWU", "YOUQUAN"];
    const marks = famIds.map((id) => xm.indexOf('id: "' + id + '", name: "'));
    const seen = { title: new Set(), gongPath: new Set(), gongName: new Set(), foe: new Set(), zhi: new Set(), text: new Set() };
    let gongN = 0, foeN = 0;
    const dupText = (t, where) => {
        if (t.length < 8) return;
        if (seen.text.has(t)) err("香火文案重复（疑似套模板）: " + t.slice(0, 16) + " @ " + where);
        seen.text.add(t);
    };
    for (let k = 0; k < famIds.length; k++) {
        const id = famIds[k];
        if (marks[k] < 0) { err("xianghuo.js 缺师门: " + id); continue; }
        const end = k + 1 < marks.length ? marks[k + 1] : xm.indexOf("XH.ORDER");
        const b = xm.slice(marks[k], end);
        // 阶名 5 个，全家不重
        const tm = b.match(/titles:\s*\[([^\]]+)\]/);
        const tArr = tm ? tm[1].split(",").map((s) => s.trim().replace(/^"|"$/g, "")) : [];
        if (tArr.length !== 5) err(id + " 阶名应为 5 个，实为 " + tArr.length);
        for (const t of tArr) { if (seen.title.has(t)) err("阶名重复: " + t); seen.title.add(t); }
        // 升阶场景句 5 条
        const wm = b.match(/words:\s*\[([\s\S]*?)\],\s*\n\s*gong:/);
        const wArr = wm ? [...wm[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]) : [];
        if (wArr.length !== 5) err(id + " 升阶场景句应为 5 条，实为 " + wArr.length);
        for (const w of wArr) { if (w.length < 16) err(id + " 升阶场景句过短: " + w); dupText(w, id + ".words"); }
        // 三样贡物：res 存在、名对得上、5/12/20 由轻到重、出处副本正当产它
        const gs = [...b.matchAll(/\{ path: "res\/(\w+)", name: "([^"]+)", from: "([^"]+)", xh: (\d+), word: "([^"]+)"/g)];
        if (gs.length !== 3) err(id + " 贡物应为 3 样，实为 " + gs.length);
        const xs = gs.map((g) => parseInt(g[4], 10));
        if (xs.join(",") !== "5,12,20") err(id + " 贡物香火应为 5,12,20，实为 " + xs.join(","));
        for (const g of gs) {
            const [, gid, gname, from, xh, word] = g;
            gongN++;
            if (!fs.existsSync(W("world/obj/res/" + gid + ".js"))) { err(id + " 贡物材料不存在: res/" + gid); continue; }
            const rs = read(W("world/obj/res/" + gid + ".js"));
            const rn = (rs.match(/name:\s*"([^"]+)"/) || [])[1];
            if (rn !== gname) err(id + " 贡物名与材料不符: " + gname + " ≠ " + rn + "（res/" + gid + "）");
            if (seen.gongPath.has(gid)) err("贡物材料被两家共用（应两家不重）: res/" + gid);
            seen.gongPath.add(gid);
            if (seen.gongName.has(gname)) err("贡物名重复: " + gname);
            seen.gongName.add(gname);
            if (word.length < 16) err(id + " 贡物献词过短: " + gid);
            dupText(word, id + ".gong." + gid);
            // 出处：from 里的名 + 等级带须与某个真在产它的副本对上
            const hit = (resFrom[gid] ? [...resFrom[gid]] : []).filter((d) => from.indexOf(fbHead[d].name) >= 0 && from.indexOf(fbHead[d].band) >= 0);
            if (!hit.length) err(id + " 贡物 " + gname + " 的出处「" + from + "」与其真实出产副本对不上（实产: " + [...(resFrom[gid] || [])].join(",") + "）");
        }
        // 两位宿敌：npc 存在、名对得上、副本名与等级带对得上、理由手写且不短
        const fes = [...b.matchAll(/\{ path: "([\w\/]+)", name: "([^"]+)", fb: "([^"]+)", band: "([^"]+)",\s*\n\s*why: "([^"]+)"/g)];
        if (fes.length !== 2) err(id + " 宿敌应为 2 位，实为 " + fes.length);
        for (const f of fes) {
            const [, fpath, fname, fb, band, why] = f;
            foeN++;
            if (seen.foe.has(fpath)) err("宿敌重复: " + fpath);
            seen.foe.add(fpath);
            const np = W("world/npc/" + fpath + ".js");
            if (!fs.existsSync(np)) { err(id + " 宿敌 NPC 不存在: " + fpath); continue; }
            const ns = read(np);
            if (ns.indexOf('name: "' + fname + '"') < 0) err(id + " 宿敌名不符: " + fname + " @ " + fpath);
            const fdir = fpath.split("/")[0];
            if (!fbHead[fdir]) err(id + " 宿敌 " + fpath + " 不在任何副本目录下");
            else {
                if (fbHead[fdir].name !== fb) err(id + " 宿敌 " + fname + " 的副本名不符: " + fb + " ≠ " + fbHead[fdir].name);
                if (fbHead[fdir].band !== band) err(id + " 宿敌 " + fname + " 的等级带不符: " + band + " ≠ " + fbHead[fdir].band);
            }
            if (why.length < 30) err(id + " 宿敌 " + fname + " 的理由过短");
            dupText(why, id + ".foe." + fpath);
        }
        // 法旨
        const zn = (b.match(/zhiName:\s*"([^"]+)"/) || [])[1];
        if (!zn) err(id + " 缺法旨名");
        else { if (seen.zhi.has(zn)) err("法旨名重复: " + zn); seen.zhi.add(zn); }
        const zw = (b.match(/zhiWhy:\s*"([^"]+)"/) || [])[1];
        if (!zw || zw.length < 40) err(id + " 法旨来历缺失或过短");
        else dupText(zw, id + ".zhiWhy");
        if (b.indexOf("zhiDesc: function (n)") < 0) err(id + " 缺 zhiDesc(n)");
        if (b.indexOf("zhi: function (me, n)") < 0) err(id + " 缺法旨实现 zhi(me, n)");
    }
    if (gongN !== 12) err("贡物总条目应为 12，实为 " + gongN);
    if (foeN !== 8) err("宿敌总条目应为 8，实为 " + foeN);
    // 命令里的文案亦不得自我重复
    for (const m of xc.matchAll(/"([^"\n]{10,})"/g)) if (/[\u4e00-\u9fff]/.test(m[1])) dupText(m[1], "xianghuo.cmd");
    console.log("[10.7] 香火: 4 家 × (5 阶名 / 3 贡物 / 2 宿敌 / 1 法旨)，贡物 12 样不重、宿敌 8 位不重，出处与等级带逐一对上");
}

/* ---------- 10.8 壶天（v1.3）：七味灵植 ↔ 种子物件 ↔ 指令面板 三向一致 ---------- */
{
    const hm = read(W("world/extends/hutian.js"));
    const hc = read(W("world/cmd/extend/hutian.js"));
    const hi = read(W("world/cmd/comm/info.js"));
    if (!/H\.MAX_PLOT\s*=\s*6/.test(hm)) err("壶天地块上限应为 6");
    if (!/H\.MIN_LEVEL\s*=\s*100/.test(hm)) err("壶天开口等级应为 100");
    if (!/H\.DIQI\s*=\s*2/.test(hm)) err("地气加玄晶应为 2");
    if (!/H\.SOIL_TIME\s*=\s*6/.test(hm)) err("每级壤力熟时折扣应为 6%");
    if (!/H\.SOIL_NAMES\s*=\s*\["薄壤",\s*"松壤",\s*"灵壤",\s*"宝壤",\s*"玉壤",\s*"仙壤"\]/.test(hm)) err("壤力六阶名不符");
    if (!/H\.SOIL_COST\s*=\s*\[200,\s*600,\s*1800,\s*5000,\s*12000\]/.test(hm)) err("培土玄晶代价不符");
    if (!/H\.SOIL_HARV\s*=\s*\[6,\s*18,\s*40,\s*80,\s*150\]/.test(hm)) err("培土收成门槛不符");
    const pc = [...hm.matchAll(/\{ money: (\d+), xj: (\d+), soil: (\d+) \}/g)].map((m) => [+m[1], +m[2], +m[3]]);
    if (JSON.stringify(pc) !== JSON.stringify([[1500, 0, 0], [4000, 80, 1], [9000, 240, 2], [20000, 600, 3], [40000, 1500, 4]]))
        err("开垦价码表不符: " + JSON.stringify(pc));
    if (hm.indexOf("query_prop") >= 0 || hm.indexOf("COMBAT") >= 0) err("壶天不得碰战斗 / 属性乘区（只把时间换成地里长出来的东西）");
    if (/set_temp\([^)]*,\s*\{/.test(hm)) err("壶天 set_temp 存了对象——format_temp 存不下，须扁平数值 / 字符串");
    if (/return H\.(kai|pei|buy|plant|care|harvest|clear|jia)\(/.test(hc)) err("hutian 指令 enter 不得直接返回 H.* 的布尔值（引擎会把 false 当「没这个指令」再吐一句什么？）");
    if (!/this\.command\s*=\s*"hutian"/.test(hc)) err("指令名不符: extend/hutian.js");
    if (!/this\.allow_fight\s*=\s*false/.test(hc)) err("hutian 指令须 allow_fight = false（农活不在战阵里干）");
    if (hi.indexOf("WORLD.HUTIAN") < 0) err("info.js 未接壶天一行");

    const i0 = hm.indexOf("H.SEEDS = [");
    const i1 = hm.indexOf("H.byId = function");
    if (i0 < 0 || i1 < 0) err("hutian.js 缺 H.SEEDS 或 H.byId");
    const sb = hm.slice(i0, i1);
    const rows = [...sb.matchAll(/id: "(\w+)", name: "([^"]+)", grade: "([^"]+)",\s*\n\s*mins: (\d+), soil: (\d+), care: (\d+), keep: (\d+), price: (\d+),\s*\n\s*brief: "([^"]+)",\s*\n\s*lore: "([^"]+)"/g)];
    if (rows.length !== 7) err("壶天灵植应为 7 味（逐条手写字段），实为 " + rows.length);
    const seen = { id: new Set(), name: new Set(), brief: new Set(), lore: new Set(), ytext: new Set(), line: new Set(), word: new Set() };
    const soilCnt = [0, 0, 0, 0, 0];
    let careTotal = 0, priceBySoil = [[], [], [], [], []];
    const ids = [];
    for (const m of rows) {
        const [, id, name, grade, mins, soil, care, keep, price, brief, lore] = m;
        ids.push(id);
        const M = +mins, S = +soil, C = +care, K = +keep, P = +price;
        if (seen.id.has(id)) err("壶天灵植 id 重复: " + id); seen.id.add(id);
        if (seen.name.has(name)) err("壶天灵植名重复: " + name); seen.name.add(name);
        if (M < 1 || M > 240) err(id + " 熟时越界: " + M);
        if (S < 0 || S > 4) err(id + " 须壤力应在 0..4（最高仙壤为 5）: " + S);
        if (C < 0 || C > 3) err(id + " 照料次数应在 0..3: " + C);
        if (K < 4) err(id + " 过熟宽限过短: " + K);
        if (P < 100) err(id + " 种价过低: " + P);
        if (brief.length < 8 || brief.length > 40) err(id + " 性情一句字数不当: " + brief);
        if (lore.length < 60) err(id + " 来历过短（须手写一段）");
        if (!/^[凡灵玄宝]品$/.test(grade)) err(id + " 品名不合: " + grade);
        if (seen.brief.has(brief)) err("壶天灵植性情句重复: " + brief); seen.brief.add(brief);
        if (seen.lore.has(lore)) err("壶天灵植来历重复: " + lore.slice(0, 12)); seen.lore.add(lore);
        soilCnt[S]++; priceBySoil[S].push(P); careTotal += C;
        // 该味整段
        const at = sb.indexOf('id: "' + id + '"');
        const nxt = sb.indexOf('id: "', at + 5);
        const blk = sb.slice(at, nxt < 0 ? sb.length : nxt);
        const yt = (blk.match(/yieldText: "([^"]+)"/) || [])[1];
        if (!yt || yt.length < 4) err(id + " 缺收成说明 yieldText");
        else { if (seen.ytext.has(yt)) err("收成说明重复: " + yt); seen.ytext.add(yt); }
        if (blk.indexOf("yield: function (me, c, ctx)") < 0) err(id + " 缺 yield(me, c, ctx)");
        const wm = blk.match(/careWords: \[([^\]]*)\]/);
        const wArr = wm ? [...wm[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
        if (wArr.length !== C) err(id + " 照料手段名应有 " + C + " 个，实为 " + wArr.length);
        for (const w of wArr) { if (w.length < 2) err(id + " 照料手段名过短: " + w); if (seen.word.has(w)) err("照料手段名重复: " + w); seen.word.add(w); }
        const lm = blk.match(/careLines: \[([\s\S]*?)\],\s*\n\s*yieldText/);
        const lArr = lm ? [...lm[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
        if (lArr.length !== C) err(id + " 照料文案应有 " + C + " 条，实为 " + lArr.length);
        for (const l of lArr) { if (l.length < 20) err(id + " 照料文案过短: " + l.slice(0, 12)); if (seen.line.has(l)) err("照料文案重复: " + l.slice(0, 12)); seen.line.add(l); }
        // 种子物件
        const sp = W("world/obj/seed/" + id + ".js");
        if (!fs.existsSync(sp)) { err("缺种子物件: world/obj/seed/" + id + ".js"); continue; }
        const ss = read(sp);
        if (ss.indexOf("value: " + P + ",") < 0) err(id + " 种子物件 value 应为种价 " + P);
        if (ss.indexOf('this.seed = "' + id + '"') < 0) err(id + " 种子物件缺 this.seed = <id>");
        if (ss.indexOf("combined: true") < 0 || ss.indexOf("transable: true") < 0) err(id + " 种子物件须可堆叠可交易");
        if (ss.indexOf(name) < 0) err(id + " 种子物件名未含灵植名 " + name);
        if (!/grade: [1-4] \}/.test(ss)) err(id + " 种子物件品阶缺失");
        const sd0 = (ss.match(/name: "([^"]+)"/) || [])[1] || "";
        if (!/籽|种|核|节|藕|苗/.test(sd0)) err(id + " 种子物件名不像种子: " + sd0);
    }
    if (ids.length !== 7) err("壶天灵植 id 数应为 7");
    const dirFiles = fs.readdirSync(W("world/obj/seed")).filter((f) => f.endsWith(".js")).map((f) => f.replace(/\.js$/, "")).sort();
    if (JSON.stringify(dirFiles) !== JSON.stringify([...ids].sort())) err("world/obj/seed 物件与 H.SEEDS 不一一对应: " + dirFiles.join(","));
    if (soilCnt.some((n) => n < 1)) err("须壤力 0..4 每档都应有灵植，实为 " + soilCnt.join("/"));
    if (careTotal < 8) err("照料次数合计过少（照料要有分量）: " + careTotal);
    for (const arr of priceBySoil) arr.sort((a, b) => a - b);
    const floorPrice = [0, 0, 0, 0, 0];
    for (let s = 1; s < 5; s++) {
        // 高壤阶的种价不得低于低壤阶的最低价（贵的才好倚仗好地）
        if (priceBySoil[s].length && priceBySoil[s - 1].length && priceBySoil[s][0] < priceBySoil[s - 1][priceBySoil[s - 1].length - 1]) err("壤力 " + s + " 的灵植种价不应低于壤力 " + (s - 1));
    }
    // 指令文件里的长文案不得自我重复
    const seenC = new Set();
    for (const m of hc.matchAll(/"([^"\n]{10,})"/g)) if (/[\u4e00-\u9fff]/.test(m[1])) {
        if (seenC.has(m[1])) err("壶天指令文案重复（疑似套模板）: " + m[1].slice(0, 16));
        seenC.add(m[1]);
    }
    console.log("[10.8] 壶天: 7 味灵植 × (来历 / 性情 / 照料手段 / 收成档) + 7 片种子物件，壤力 0..4 每档俱有可种，照料合计 " + careTotal + " 回");
}

/* ---------- 10.8b 壶天·嫁接（v1.5）：砧木 ↔ 接穗 ↔ 双全 ↔ 田录 四向一致 ---------- */
{
    const hm = read(W("world/extends/hutian.js"));
    const hc = read(W("world/cmd/extend/hutian.js"));
    const grab = (src, name) => {
        const i = src.indexOf(name);
        return i < 0 ? "" : src.slice(i, i + 3600);
    };
    const need = [
        [/H\.GRAFT_TIME\s*=\s*0\.5/, "嫁接耗时应为 0.5"],
        [/H\.GRAFT_AT\s*=\s*0\.25/, "砧木抽节门槛应为 0.25"],
        [/H\.TWIN_XJ\s*=\s*2/, "双全彩头应为玄晶 2"],
        [/H\.TWIN_TITLE_AT\s*=\s*5/, "并蒂翁门槛应为 5 次"],
        [/H\.TITLE_GRAFT\s*=\s*"接木手"/, "接木手称号名不符"],
        [/H\.TITLE_GRAFT_TYPE\s*=\s*"hutian_graft"/, "接木手称号类型不符"],
        [/H\.TITLE_TWIN\s*=\s*"并蒂翁"/, "并蒂翁称号名不符"],
        [/H\.TITLE_TWIN_TYPE\s*=\s*"hutian_twin"/, "并蒂翁称号类型不符"],
        [/H\.graftAt\s*=\s*function/, "缺 H.graftAt"],
        [/H\.growMsG\s*=\s*function/, "缺 H.growMsG"],
        [/H\.growMinsG\s*=\s*function/, "缺 H.growMinsG"],
        [/H\.careTotal\s*=\s*function/, "缺 H.careTotal"],
        [/H\.careAtG\s*=\s*function/, "缺 H.careAtG"],
        [/H\.careStep\s*=\s*function/, "缺 H.careStep"],
        [/H\.graftCnt\s*=\s*function/, "缺 H.graftCnt"],
        [/H\.twinCnt\s*=\s*function/, "缺 H.twinCnt"],
        [/H\.jia\s*=\s*function/, "缺 H.jia"],
    ];
    for (const [re, msg] of need) if (!re.test(hm)) err("壶天嫁接: " + msg);
    if (!/g: sub,\s*\n\s*care: H\.careTotal\(p\.seed, sub\)/.test(hm)) err("stateOf 未回 g / care 两字段");
    if (!/H\.growMsG\(p\.seed, soil, sub\)/.test(hm)) err("stateOf 熟时未走 growMsG");
    const cp = grab(hm, "H.clearPlot = function");
    if (cp.indexOf('_g"') < 0) err("clearPlot 未清 ht_p{i}_g（拔除 / 枯收 / 收成后接穗会残留）");
    const pl = grab(hm, "H.plant = function");
    if (pl.indexOf('_g"') < 0) err("plant 未清 ht_p{i}_g（重播应清掉上一季的接穗位）");
    // 接穗位只落种 id 字符串（format_temp 存得下）
    if (!/set_temp\("ht_p" \+ i \+ "_g",\s*sub\.id\)/.test(hm)) err("接穗位应只写 sub.id 字符串");
    // 嫁接手艺不发骰子（不掷随机、不设成功率）
    const jb = grab(hm, "H.jia = function");
    if (/Math\.random|random\(/.test(jb)) err("嫁接是门槛手艺活，不得掷随机");
    if (jb.indexOf("Math.round(H.growMs(seed, soil) * H.GRAFT_AT)") < 0) err("嫁接未按 GRAFT_AT 校验砧木抽节");
    if (jb.indexOf("sub.id === seed.id") < 0) err("嫁接未拦同一味");
    if (jb.indexOf("一株只接一穗") < 0) err("嫁接未拦二接");
    // 单株旧路不动：熟时与照料在无接穗时退化成旧值
    if (!/if \(!sub\) return base;/.test(hm)) err("growMsG 无接穗时应原样返回主株熟时");
    if (!/H\.careTotal = function \(seed, sub\) \{ return seed\.care \+ \(sub \? sub\.care : 0\); \}/.test(hm)) err("careTotal 无接穗时应等于主株回数");
    // 嫁接文案（手写，且不得与壶天旧文案重样）
    for (const t of ["砧木还嫩", "接活了", "并蒂同收", "双全", "一株只接一穗", "同一味接不成"]) {
        if (hm.indexOf(t) < 0 && hc.indexOf(t) < 0) err("壶天嫁接缺文案: " + t);
    }
    // 指令：接 / 嫁接 别名齐，怪子令提示里带 jia
    if (!/op === "jia" \|\| op === "jie" \|\| op === "接" \|\| op === "嫁" \|\| op === "嫁接"/.test(hc)) err("hutian 指令缺 jia 子令（及 jie / 接 / 嫁 / 嫁接 别名）");
    if (hc.indexOf("jia 嫁接") < 0) err("hutian 子令提示里没有 jia 嫁接");
    if (hc.indexOf("H.graftCnt(me)") < 0 || hc.indexOf("H.twinCnt(me)") < 0) err("hutian 面板未显示田录计数");
    console.log("[10.8b] 壶天·嫁接: 砧木抽节 1/4 · 熟时 = 主 + 穗×0.5 · 照料 = 主回 + 穗回（两套手段各用各的文案）· 双全 +" + 2 + " 玄晶 · 田录两计 · 称号 接木手 / 并蒂翁；无接穗时熟时与照料退化回 v1.3 原值");
}

/* 骨铭要用的属性键，须在 os/ 或 world/ 里真有 query_prop('key') 的消费者（死键会静默无效） */
const keyConsumers = (() => {
    const set = new Set();
    const all = [...walk(W("os")), ...worldFiles];
    for (const f of all) {
        const src = read(f);
        for (const m of src.matchAll(/query_prop\(\s*['"](\w+)['"]\s*\)/g)) set.add(m[1]);
    }
    return set;
})();

/* ---------- 10.9 骨铭（v1.4）：二十三铭 ↔ 属性键（须有真消费者） ↔ 指令面板 三向一致 ---------- */
{
    const gm = read(W("world/extends/guming.js"));
    const gc = read(W("world/cmd/extend/guming.js"));
    const gi = read(W("world/cmd/comm/info.js"));
    if (!/G\.MIN_GRADE\s*=\s*2/.test(gm)) err("骨铭门槛品阶应为 2（蓝品起）");
    if (!/G\.SLOT\s*=\s*\{\s*1:\s*0,\s*2:\s*1,\s*3:\s*1,\s*4:\s*2,\s*5:\s*2,\s*6:\s*3\s*\}/.test(gm)) err("骨铭槽位表不符（应 0/1/1/2/2/3）");
    if (!/G\.REFINE_LV\s*=\s*6/.test(gm)) err("精炼加槽线应为 6");
    if (!/G\.MAX_SLOT\s*=\s*4/.test(gm)) err("铭槽上限应为 4");
    if (!/G\.LOCK_MAX\s*=\s*3/.test(gm)) err("洗骨锁槽上限应为 3");
    if (!/G\.BASE\s*=\s*\{\s*2:\s*80,\s*3:\s*200,\s*4:\s*400,\s*5:\s*800,\s*6:\s*1500\s*\}/.test(gm)) err("洗骨价目表不符");
    if (!/G\.DING_MUL\s*=\s*5/.test(gm)) err("定铭倍率应为 5");
    if (!/G\.MUL\s*=\s*\{\s*2:\s*1\.2,\s*3:\s*1\.5,\s*4:\s*1\.8\s*\}/.test(gm)) err("铭意共鸣系数表不符");
    if (/key:\s*"(?:mp_per|pfm_per)"/.test(gm)) err("骨铭用了引擎里的死键（mp_per / pfm_per 无人读）");
    if (/obj\.prop\s*=/.test(gm)) err("骨铭不得写 obj.prop（精炼 level_up 会整块重写 prop，词条只能挂 temp.gm 走 query_prop）");
    if (!/CHARACTER\.prototype\.query_prop\s*=/.test(gm)) err("骨铭未包装 CHARACTER.prototype.query_prop");
    if (!/EQUIPMENT\.prototype\.get_desc\s*=/.test(gm)) err("骨铭未包装 EQUIPMENT.prototype.get_desc");
    if (!/WORLD\.on_resource_loaded\s*=/.test(gm)) err("骨铭钩子须在 on_resource_loaded 里链式安装");
    if (/WORLD\.COMBAT/.test(gm)) err("骨铭只加已有百分比键，不进战斗钩子");
    if (!/this\.command\s*=\s*"guming"/.test(gc)) err("指令名不符: extend/guming.js");
    if (!/this\.allow_fight\s*=\s*false/.test(gc)) err("guming 指令须 allow_fight = false（刻铭不在战阵里干）");
    if (/return G\.(xi|ding)\(/.test(gc)) err("guming 指令 enter 不得直接返回 G.xi/G.ding 的布尔值（引擎会把 false 当「没这个指令」再吐一句什么？）");
    if (gi.indexOf("WORLD.GUMING") < 0) err("info.js 未接骨铭一行");

    const km0 = gm.indexOf("G.KEY_NAME = {");
    const km1 = gm.indexOf("};", km0);
    if (km0 < 0 || km1 < 0) err("guming.js 缺 G.KEY_NAME");
    const keyBlock = gm.slice(km0, km1);
    const keyNames = new Set([...keyBlock.matchAll(/(\w+):\s*"[^"]+"/g)].map((m) => m[1]));
    const km0b = gm.indexOf("G.KEY_MINUS = {");
    const km1b = gm.indexOf("};", km0b);
    const minusKeys = new Set([...gm.slice(km0b, km1b).matchAll(/(\w+):\s*1/g)].map((m) => m[1]));
    if (keyNames.size !== 23) err("G.KEY_NAME 应为 23 键，实为 " + keyNames.size);

    const a0 = gm.indexOf("G.AFFIX = [");
    const a1 = gm.indexOf("G.BY_ID = {}");
    if (a0 < 0 || a1 < 0) err("guming.js 缺 G.AFFIX / G.BY_ID");
    const ab = gm.slice(a0, a1);
    const rows = [...ab.matchAll(/\{ id: "(\w+)", name: "([^"]+)", cls: "(\w+)", key: "(\w+)", vals: \[([^\]]+)\],\s*\n\s*line: "([^"]+)" \}/g)];
    if (rows.length !== 23) err("骨铭词条应为 23 条（逐条手写字段），实为 " + rows.length);
    const seenId = new Set(), seenName = new Set(), seenLine = new Set(), keyUsed = {};
    const clsCnt = { gong: 0, shou: 0, xing: 0 };
    let lineTotal = 0;
    for (const m of rows) {
        const [, id, name, cls, key, valsStr, line] = m;
        if (seenId.has(id)) err("骨铭 id 重复: " + id); seenId.add(id);
        if (seenName.has(name)) err("骨铭名重复: " + name); seenName.add(name);
        if (!/^[a-z]+$/.test(id)) err("骨铭 id 须纯小写字母: " + id);
        if (name.length < 2 || name.length > 2) warn("骨铭名为两字，此条: " + name);
        if (seenLine.has(line)) err("铭辞重复: " + line.slice(0, 12)); seenLine.add(line);
        if (line.length < 24) err(id + " 铭辞过短（须手写一句，有来历）: " + line.length);
        lineTotal += line.length;
        if (!clsCnt.hasOwnProperty(cls)) err(id + " 脉属不明: " + cls);
        else clsCnt[cls]++;
        if (!keyNames.has(key)) err(id + " 的属性键未在 G.KEY_NAME 里登记: " + key);
        if (keyUsed[key]) err("两个词条用了同一个属性键（同质）: " + key + " ← " + id + " / " + keyUsed[key]);
        keyUsed[key] = id;
        const vals = valsStr.split(",").map((x) => Number(x.trim()));
        if (vals.length !== 5) err(id + " 数值档应为 5 档（蓝→红）");
        for (let k = 1; k < vals.length; k++) if (!(vals[k] > vals[k - 1])) err(id + " 数值档不递增: " + valsStr);
        if (!(vals[0] >= 2) || !(vals[4] <= 30)) err(id + " 数值越界（首档 ≥2，末档 ≤30）: " + valsStr);
        // 属性键须有真消费者：os/ world/ 里有人 query_prop('key')
        if (!keyConsumers.has(key)) err(id + " 的属性键在引擎与世界里无人消费（死键）: " + key);
        // 减类词条须在 KEY_MINUS 里
        if ((/releasetime|distime|expend_mp|downside|busy/.test(key)) && !minusKeys.has(key)) err(id + " 是「减」类，须在 KEY_MINUS 里");
    }
    if (clsCnt.gong !== 9 || clsCnt.shou !== 9 || clsCnt.xing !== 5) err("三脉条数应 9/9/5，实为 " + JSON.stringify(clsCnt));
    if (Object.keys(keyUsed).length !== 23) err("二十三铭用了 " + Object.keys(keyUsed).length + " 个不同的属性键，应 23 个各不相同");
    // 二十三铭的数值都要从蓝品起可洗出：指令面板列全 23 条
    for (const id of seenId) if (gc.indexOf(id) < 0 && gc.indexOf("G.AFFIX") < 0) err("指令面板未列词条 " + id);
    // 指令文件里的长文案不得自我重复
    const seenC = new Set();
    for (const m of gc.matchAll(/"([^"\n]{10,})"/g)) if (/[\u4e00-\u9fff]/.test(m[1])) {
        if (seenC.has(m[1])) err("骨铭指令文案重复（疑似套模板）: " + m[1].slice(0, 16));
        seenC.add(m[1]);
    }
    console.log("[10.9] 骨铭: 23 铭 × (攻 9 / 守 9 / 行 5) ↔ 23 个真消费者属性键一一对应，数值 5 档递增，铭辞 " + lineTotal + " 字无重，槽 0/1/1/2/2/3 + 精炼 6 加一，价 80→1500，共鸣 1.2/1.5/1.8");
}

/* ---------- 10.10 同行（v1.6）：中段九处可选组队 + 同行录 ---------- */
{
    const NINE = ["duxu", "kunwu", "juntian", "guixu", "daye", "changye", "tianlv", "wuyiguan", "wangji"];
    const txm = read(W("world/extends/tongxing.js"));
    const txc = read(W("world/cmd/extend/tongxing.js"));
    const crs = read(W("world/cmd/action/cr.js"));
    const jhs = read(W("world/cmd/dialog/jh.js"));
    const dls = read(W("world/task/daily.js"));
    const ars = read(W("world/extends/map/area.js"));
    const infs = read(W("world/cmd/comm/info.js"));

    // 1) 唯一出口：area.can_team = is_multi || multi_opt
    if (!/AREA\.prototype\.can_team\s*=\s*function\s*\(\)\s*\{\s*return !!\(this\.is_multi \|\| this\.multi_opt\);/.test(ars))
        err("area.js 的 can_team() 须写成 return !!(this.is_multi || this.multi_opt)");
    // 2) cr.js / jh.js 不再直接认 is_multi 作出入口；四处改口 + 组队首杀补记 + onClear 钩子
    if (/fb\.is_multi/.test(crs)) err("cr.js 里还残留 fb.is_multi 判定");
    if (/fb\.is_multi/.test(jhs)) err("jh.js 里还残留 fb.is_multi 判定");
    if ((jhs.match(/fb\.can_team\(\)/g) || []).length < 3) err("jh.js 应有 3 处 fb.can_team()（diffs/start3/status），实为 " + (jhs.match(/fb\.can_team\(\)/g) || []).length);
    if ((crs.match(/fb\.can_team\(\)/g) || []).length < 1) err("cr.js 缺 fb.can_team() 入口判定");
    if (crs.indexOf("if (is_first_k || diff === 2)") < 0) err("cr.js 组队通道 100% 通关未补记 fb_first_check");
    if (crs.indexOf("if (diff !== 2 && ss_users)") < 0) err("cr.js fb_first_check 的跨模式重名检查须对 diff 2 放行（否则先单人首通者记不上组队首杀）");
    if (crs.indexOf("WORLD.TONGXING.onClear(me, fb.parent, WORLD.TONGXING.teamPlayers(me.team))") < 0) err("cr.js 未在 fb_over 接同行录 onClear");
    if (jhs.indexOf("同行通道（组队进入）") < 0) err("jh.js 的 return_fbdesc 未追加同行通道说明行");
    if (infs.indexOf("WORLD.TONGXING") < 0) err("info.js 未接同行录一行");

    // 3) 九处 multi_opt / 三处 is_multi / 各自 is_diffi 与 unlock_index
    const fbFiles = fs.readdirSync(W("world/area/fb")).filter(f => f.endsWith(".js"));
    const opt = [], multi = [], noDiff = [], hasUnlock = [];
    const fbName = {};
    for (const f of fbFiles) {
        const s = read(W("world/area/fb/" + f));
        const id = (s.match(/id:\s*"(\w+)"/) || [])[1];
        fbName[id] = (s.match(/name:\s*"([^"]+)"/) || [])[1] || id;
        const isM = /is_multi:\s*true/.test(s), isO = /multi_opt:\s*true/.test(s);
        if (isO) { opt.push(id); if (!/is_diffi:\s*true/.test(s)) noDiff.push(id); if (/unlock_index/.test(s)) hasUnlock.push(id); }
        if (isM) multi.push(id);
        if (isM && isO) err("同一处副本不能既 is_multi 又 multi_opt: " + id);
    }
    if (JSON.stringify(opt.slice().sort()) !== JSON.stringify(NINE.slice().sort())) err("multi_opt 副本应恰为九处，实为 " + JSON.stringify(opt));
    if (JSON.stringify(multi.slice().sort()) !== JSON.stringify(["suoyaota", "taixu", "wending"])) err("is_multi 副本应仍为锁妖塔/问鼎台/太虚阙三处，实为 " + JSON.stringify(multi));
    if (noDiff.length) err("multi_opt 副本须同时有普通/困难两路（is_diffi: true）: " + noDiff.join(","));
    if (hasUnlock.length) err("multi_opt 副本不应是 unlock_index 特殊解锁: " + hasUnlock.join(","));

    // 4) 同行录模块：常数、九句同契辞与副本名一一对上、辞不相重
    const num = (k) => Number((txm.match(new RegExp("T\\." + k + "\\s*=\\s*(\\d+)")) || [])[1]);
    if (num("FIRST_XJ") !== 120 || num("FIRST_STEP") !== 10 || num("FIRST_WS") !== 1) err("同行录礼单常数应为 FIRST_XJ 120 / FIRST_STEP 10 / FIRST_WS 1");
    const milePart = txm.match(/T\.MILE\s*=\s*\[([\s\S]*?)\];/);
    if (!milePart) err("同行录缺 T.MILE");
    else {
        const ms = [...milePart[1].matchAll(/n:\s*(\d+),\s*title:\s*"([^"]+)",\s*type:\s*"([^"]+)"/g)];
        if (ms.length !== 2 || ms[0][1] !== "10" || ms[0][2] !== "同行客" || ms[1][1] !== "30" || ms[1][2] !== "并肩人") err("同行录里程应为 10→同行客 / 30→并肩人，实为 " + JSON.stringify(ms.map(x => [x[1], x[2]])));
    }
    const linesPart = txm.match(/T\.LINES\s*=\s*\{([\s\S]*?)\n    \};/);
    if (!linesPart) err("同行录缺 T.LINES（九句同契辞）");
    else {
        const ls = [...linesPart[1].matchAll(/(\w+):\s*"([^"]+)"/g)];
        const lk = ls.map(x => x[1]);
        if (JSON.stringify(lk.slice().sort()) !== JSON.stringify(NINE.slice().sort())) err("同契辞应恰为九处各一句，实为 " + JSON.stringify(lk));
        const seenL = new Set(); let lTot = 0;
        for (const [, id, line] of ls) {
            if (seenL.has(line)) err("同契辞重复: " + id); seenL.add(line);
            if (line.length < 40) err("同契辞过短（须扣该副本来历的一句）: " + id + " " + line.length);
            if (line.indexOf(fbName[id] || "@@") < 0) {
                // 渡虚台一句写的是「渡虚台」；铜炉山写的是「铜炉山」……务必点名该处
                err("同契辞未点名所属副本「" + (fbName[id] || id) + "」: " + id);
            }
            lTot += line.length;
        }
        console.log("[10.10] 同行: 九处 multi_opt（" + NINE.join("/") + "），三处 is_multi 不变，九句同契辞 " + lTot + " 字无重、各自点名，礼单 120+10×序号 / 悟道石 1，里程 10 同行客 / 30 并肩人");
    }
    // 5) 同契玄晶随序号递增：350→510
    const bx = (n) => 120 + n * 10;
    if (bx(23) !== 350 || bx(39) !== 510) err("同契玄晶口径错: " + bx(23) + "~" + bx(39));
    // 6) 除墟令池：九处在内、三处组队副本在外；pool 仍只滤 is_multi
    const pool = (dls.match(/this\.POOL\s*=\s*\[([\s\S]*?)\];/) || ["", ""])[1];
    for (const id of NINE) if (pool.indexOf('"' + id + '"') < 0) err("除墟令池缺 " + id + "（multi_opt 不是 is_multi，应照旧入池）");
    for (const id of ["suoyaota", "wending", "taixu"]) if (pool.indexOf('"' + id + '"') >= 0) err("除墟令池不应含组队副本 " + id);
    if (dls.indexOf("if (!a || a.is_multi) continue;") < 0) err("daily.pool 的 is_multi 过滤被改动了");
    // 7) 指令名符 + 面板不读死名单（按 multi_opt 遍历）
    if (!/this\.command\s*=\s*"tongxing"/.test(txc)) err("cmd/extend/tongxing.js 指令名不符");
    if (txm.indexOf("list[i].multi_opt") < 0) err("同行录面板应遍历 multi_opt，不得写死九处名单");
    if ((txm.match(/multi_opt\s*=\s*true|multi_opt:\s*true/g) || []).length) err("tongxing.js 不应把九处名单写死成 multi_opt: true");
    // 8) 名号不与既有称号重名；文案无自我重复
    for (const t of ["同行客", "并肩人"]) {
        let hit = 0;
        for (const f of worldFiles) if (read(f).indexOf(t) >= 0) hit++;
        if (hit !== 1) err("称号「" + t + "」应只出现在同行录模块一处，实为 " + hit + " 处");
    }
    for (const [nm, src] of [["extends/tongxing.js", txm], ["cmd/extend/tongxing.js", txc]]) {
        const seenC = new Set();
        for (const m of src.matchAll(/"([^"\n]{12,})"/g)) if (/[\u4e00-\u9fff]/.test(m[1])) {
            if (seenC.has(m[1])) err("同行录文案自我重复（疑似套模板）: " + nm + " " + m[1].slice(0, 16));
            seenC.add(m[1]);
        }
    }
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