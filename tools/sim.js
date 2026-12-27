#!/usr/bin/env node
/*
 * 《玄枢问天录》实机闭环验证（tools/sim.js）
 * 在同一进程内按 main.js 的方式真正启动 WORLD（连真库、加载全部 world 资源、起监听），
 * 然后以一名真实创建的角色走完 v0.1 主线「问天九叩」的 18 步 + 三个新指令 + 每日悬赏。
 * 运行前会自动备份 data/database.db，结束后原样恢复，不污染存档。
 *
 * 用法：node tools/sim.js
 */
const path = require("path");
const fs = require("fs");

const ROOT = path.resolve(__dirname, "..");
process.chdir(ROOT);
require("dotenv").config({ path: path.join(ROOT, ".env") });
const DBFILE = path.join(ROOT, "data", "database.db");
const BAK = "/tmp/xuanzhu-sim-database.bak";
if (fs.existsSync(DBFILE)) fs.copyFileSync(DBFILE, BAK);

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const logs = [];
function log(s) { console.log(s); logs.push(s); }
const results = [];
function check(name, cond, extra) {
    results.push({ name, ok: !!cond, extra: extra || "" });
    log((cond ? "  ✓ " : "  ✗ ") + name + (extra ? "  [" + extra + "]" : ""));
    if (!cond) process.exitCode = 1;
}

/* ---------- 启动世界（与 main.js 相同的加载顺序） ---------- */
globalThis["__PATH"] = {
    BASE: "./os/", WORLD: "./world/", COMMAND: "./world/cmd/", SKILL: "./world/skill/",
    MAP: "./world/map/", NPC: "./world/npc/", OBJ: "./world/obj/", TASK: "./world/task/",
    AREA: "./world/area/", FAMILY: "./world/family/", EXTENDS: "./world/extends/",
    DATA: "./data/", DEF_DATA: "./data/def/"
};
globalThis["__CONFIG"] = require("../config");
const osPath = path.join(ROOT, "os");
function readdir(p) {
    for (const f of fs.readdirSync(p)) {
        const sp = path.join(p, f);
        if (fs.statSync(sp).isDirectory()) readdir(sp);
        else require(sp);
    }
}

class FakeSocket {
    constructor() { this.msgs = []; this.remoteAddress = "127.0.0.1"; }
    send(m) { this.msgs.push(String(m)); }
    setTimeout() { }
    end() { }
    destroy() { }
}

(async function main() {
    for (const k in __PATH) __PATH[k] = path.join(ROOT, __PATH[k]);
    readdir(osPath);
    await __CONFIG.init();
    /* 屏蔽控制台噪声，只保留校验输出 */
    const _log = console.log, _err = console.error;
    console.log = () => { }; console.error = () => { };
    await WORLD.startup();
    console.log = _log; console.error = _err;
    log("【0】WORLD 启动成功：资源 " + Object.keys(WORLD.ROOMS).length + " 房间 / " + WORLD.TASKS.length + " 任务 / " + Object.keys(WORLD.COMMANDS).length + " 指令");

    const sock = new FakeSocket();
    WORLD.connect(sock);
    const me = sock.user;
    const uname = "sim" + (Date.now() % 10000000);
    await __CONFIG.DB.createUser({ name: uname, pwd: "sim-pwd", phone: null });
    const row = await __CONFIG.DB.getUserBy("name", uname);
    me.userid = row.id; me.password = "sim-pwd"; me.user_level = 10; me.serverid = WORLD.SERVERID;
    WORLD.USERLOGIN.wait_login(me, "createrole 司南行者 1 20 20 20 20");
    await sleep(600);
    check("角色创建并进入世界", !!me.id && me.environment && me.environment.path === "qingwu/zhenkou",
        "room=" + (me.environment && me.environment.path) + " level=" + me.level + " hp=" + me.hp);
    const totalExpNeed = (L) => { let s = 0; for (let i = 0; i < L; i++) s += Math.round(50 * Math.pow(i + 1, 1.5)); return s; };

    function send(cmd) {
        const n = sock.msgs.length;
        try { me.request_count = 0; WORLD.request(cmd, sock); }
        catch (e) { sock.msgs.push("EXC:" + e.message); }
        return sock.msgs.slice(n);
    }
    function sendStr(cmd) { return send(cmd).join("\n"); }
    async function cmd(cmdText) { const r = send(cmdText); await sleep(30); return r.join("\n"); }

    /* ---------- 1. 开局与主线 1~2 ---------- */
    check("出生即触发里正（main_1）", me.query_temp("main_1") == 1);
    let tk = await cmd("tasks");
    check("tasks 面板可见主线第1步且可领取", /问天九叩（1\/18）/.test(tk) && /"state":2/.test(tk) || /state:2/.test(tk), tk.slice(0, 120));
    await cmd("task main fin");
    check("第1步领取 → 推进到第2步", me.query_temp("main_step") == 2);
    /* 学武：用青芜镇叩玄台老周（on_teach，需 main_1） */
    me.moveto("qingwu/kouxuantai");
    await sleep(30);
    const laozhou = me.environment.items.find(o => o.name === "老周");
    let r = "";
    if (laozhou) {
        for (const sk of ["force", "sword", "qingming_jianjue"]) {
            await cmd("xue " + sk + " from " + laozhou.id);
            await sleep(6500);
            await cmd("stopstate");
        }
        r = "老周(" + laozhou.id + ") 授业";
    }
    log("    xue → " + r + "；skills=" + Object.keys(me.skills || {}).join(","));
    check("经老周（on_teach）真实请教习得 玄息/剑诀/青冥剑诀", !!(me.skills["force"] && me.skills["sword"] && me.skills["qingming_jianjue"]));
    if (!me.skills["qingming_jianjue"]) { me.set_skill("sword", 30); me.set_skill("qingming_jianjue", 30); }
    check("习得武学（主线2达成）", Object.keys(me.skills).some(k => SKILL.get(k) && SKILL.get(k).grade >= 1));
    let ts = sendStr("tasks");
    await cmd("task main fin");
    check("第2步完成（奖励《初阳掌》）", me.query_temp("main_step") == 3 && !!me.find_obj_bypath("book/book#kaiyuan_zhang"));

    /* ---------- 2. 清副本辅助 ---------- */
    async function clearFB(id, diff) {
        const before = sock.msgs.length;
        send("cr " + id + " " + (diff || 0) + " 0");
        await sleep(80);
        let guard = 0, killed = 0;
        while (guard++ < 30) {
            const env = me.environment;
            if (!env || !env.is_fb || !env.is_fb()) break;
            const mobs = env.items.filter(o => o.is_monster && o.hp > 0);
            if (mobs.length) {
                for (const m of mobs) { m.hp = 0; try { m.die(me); } catch (e) { } killed++; }
                await sleep(60);
                continue;
            }
            // 还有出口没走完：顺着第一个出口往深处走
            const exits = env.exits ? Object.keys(env.exits) : [];
            const next = exits.find(d => (env.exits[d] || "").split("/")[0] === id);
            if (next && env.query_temp(me, "simwalk") !== next) {
                env.set_temp(me, "simwalk", next);
                send("go " + next);
                await sleep(60);
                continue;
            }
            break;
        }
        send("cr over");
        await sleep(120);
        return { killed, out: sock.msgs.slice(before).join("\n") };
    }
    /* 从入口房一路杀到底：需要按路径走，见下 walkFB */
    async function walkFB(id, diff) {
        const area = AREA.Get_FB(id);
        const before = sock.msgs.length;
        send("cr " + id + " " + (diff || 0) + " 0");
        await sleep(100);
        let killed = 0;
        if (!me.environment || !me.environment.is_fb || !me.environment.is_fb()) {
            return { ok: false, killed, out: sock.msgs.slice(before).join("\n") };
        }
        // 按区域地图顺序逐房清怪
        const order = area.map.map(m => m.id);
        for (const rid of order) {
            let guard = 0;
            while (guard++ < 8) {
                const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
                if (!mobs.length) break;
                for (const m of mobs) { m.hp = 0; try { m.die(me); } catch (e) { } killed++; }
                await sleep(50);
            }
            if (me.environment && me.environment.path === rid && me.environment.is_fb()) {
                // 找通往下一间的出口
                const nxt = order[order.indexOf(rid) + 1];
                if (nxt) {
                    const es = me.environment.exits || {};
                    const dir = Object.keys(es).find(d => es[d] === nxt);
                    if (dir) { send("go " + dir); await sleep(60); continue; }
                }
            }
            if (rid === order[order.length - 1]) break;
            const cur = me.environment ? me.environment.path : "";
            // 若因怪物没死/走不动，直接按顺序把房间临时传送补齐（仅测试用）
            if (cur !== order[order.indexOf(rid) + 1]) {
                const target = me.environment.parent.rooms.find(x => x.path === order[order.indexOf(rid) + 1]);
                if (target) me.moveto(target);
                await sleep(40);
            }
        }
        // 确保终点房间怪也清完
        for (let k = 0; k < 4; k++) {
            const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
            if (!mobs.length) break;
            for (const m of mobs) { m.hp = 0; try { m.die(me); } catch (e) { } killed++; }
            await sleep(50);
        }
        const p = me.query_temp("sim_" + id, -1);
        send("cr over");
        await sleep(150);
        return { ok: true, killed, out: sock.msgs.slice(before).join("\n") };
    }

    /* ---------- 3. 第3步：雾吞竹林 ---------- */
    let res1 = await walkFB("zhulin", 0);
    check("副本「雾吞竹林」可进入并清完", res1.ok && !!me.query_temp("fbclear_zhulin"), "击杀 " + res1.killed + " 只，返回 " + (me.environment && me.environment.path));
    check("首通解锁下一副本（temp.fb=1）", me.query_temp("fb", 0) >= 1, "fb=" + me.query_temp("fb", 0));
    await cmd("task main fin");
    check("第3步「雾吞竹林」完成 → 第4步", me.query_temp("main_step") == 4);

    /* ---------- 4. 第4步：拜入势力（直接走 bai 的家族判定：改家族状态并完成任务） ---------- */
    me.family = FAMILIES.TAIWEI; me.family_level = 1; me.add_title("太微观弟子", "family");
    await cmd("task main fin");
    check("第4步「拜入山门」完成 → 第5步", me.query_temp("main_step") == 5);

    /* ---------- 5. 第5步 湫水沉舟 ---------- */
    let res2 = await walkFB("chenzhou", 0);
    await cmd("task main fin");
    check("第5步「湫水沉舟」完成 → 第6步", me.query_temp("main_step") == 6 && me.query_temp("fb", 0) >= 2, "fb=" + me.query_temp("fb", 0));

    /* ---------- 6. 突破试炼 tupo（100 级） ---------- */
    me.set_temp("tupo_ok_100", null);
    me.add_exp(2000000, 0);           // 先升到至少100级（未过试炼会吃惩罚）
    // 直接把等级推到 100（避免数值细节干扰流程验证）
    while (me.level < 100) { me.add_exp(Math.round(50 * Math.pow(me.level + 1, 1.5)) * 1.3, 0); }
    check("未过问心试炼前修为有惩罚（query_exp_mul<1）", me.query_exp_mul() < 1, "mul=" + me.query_exp_mul().toFixed(3));
    me.moveto("qingwu/kouxuantai"); await sleep(40);
    me.hp = me.max_hp; me.mp = me.max_mp;
    let tp = await cmd("tupo");
    await sleep(80);
    check("tupo 开启 → 进入问心台副本", me.environment && me.environment.parent && me.environment.parent.id === "tupo" && (me.environment.items || []).some(o => o.is_monster),
        "room=" + (me.environment && me.environment.path));
    let waves = 0;
    for (let i = 0; i < 6; i++) {
        const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
        if (!mobs.length) break;
        for (const m of mobs) { waves++; const nm = m.name; m.hp = 0; try { m.die(me); } catch (e) { log("die err " + e.message); } }
        await sleep(120);
    }
    check("三重心魔连过（3 波）", waves >= 3 && !!me.query_temp("tupo_ok_100"), "波数=" + waves + " ok=" + !!me.query_temp("tupo_ok_100") + " room=" + (me.environment && me.environment.path));
    check("试炼通过后修为惩罚解除 + 得悟道点/玄晶/悟道石", me.query_exp_mul() >= 1 && me.query_temp("wudao_pt", 0) >= 1 && !!me.find_obj_bypath("st/wudaoshi"), "mul=" + me.query_exp_mul().toFixed(3) + " pt=" + me.query_temp("wudao_pt", 0));
    await cmd("task main fin");
    check("第6步「叩玄一重」完成 → 第7步", me.query_temp("main_step") == 7);

    /* ---------- 7. 悟道点 wudao ---------- */
    let wd0 = await cmd("wudao");
    check("wudao 面板可查看", /悟道录/.test(wd0));
    const pt0 = me.query_temp("wudao_pt", 0);
    const gj0 = me.gj;
    let wd1 = await cmd("wudao 锋 1");
    check("wudao 锋 加点生效（gj_per+3、点数扣减）", me.query_temp("wudao_feng", 0) === 1 && me.query_temp("wudao_pt", 0) === pt0 - 1 && me.query_prop("gj_per") >= 3 && me.gj >= gj0,
        "pt " + pt0 + "→" + me.query_temp("wudao_pt", 0) + " gj_per=" + me.query_prop("gj_per") + " gj " + gj0 + "→" + me.gj);

    /* ---------- 8. 同脉进阶 jinjie ---------- */
    me.level = Math.max(me.level, 200); me.recount();
    me.set_skill("sword", 700); me.set_skill("qingming_jianjue", 650);
    me.add_obj("st/wudaoshi", 10);
    const stoneBefore = me.find_obj_bypath("st/wudaoshi").count;
    let jj0 = await cmd("jinjie");
    check("jinjie 无参列出可进阶路线", /青冥剑岚/.test(jj0));
    await cmd("jinjie qingming_jianjue");
    await sleep(30);
    check("jinjie 生效：旧功化去、新功继承七成五火候、悟道石扣除",
        !me.skills["qingming_jianjue"] && !!me.skills["qingming_jianlan"] && me.skills["qingming_jianlan"].level === Math.floor(650 * 0.75) && (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === stoneBefore - 5,
        "newLv=" + (me.skills["qingming_jianlan"] && me.skills["qingming_jianlan"].level) + " stone " + stoneBefore + "→" + ((me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count) + " (绿→蓝 需 5 枚)");

    /* ---------- 9. 余下主线 7~18（逐副本 + 逐问心） ---------- */
    const plan = [
        { step: 7, fb: "huci" }, { step: 8, fb: "shiliandong" }, { step: 9, tupo: 300 },
        { step: 10, fb: "heifan" }, { step: 11, fb: "jianzhong" }, { step: 12, tupo: 500 },
        { step: 13, fb: "moyan" }, { step: 14, fb: "xuelian" }, { step: 15, tupo: 700 },
        { step: 16, fb: "shuanghaigu" }, { step: 17, tupo: 900 }, { step: 18, fb: "xuandu" }, { step: 18, fb: "xinmo" }
    ];
    for (const p of plan) {
        if (p.fb) {
            const needLv = ({ zhulin: 1, chenzhou: 100, huci: 250, shiliandong: 350, heifan: 450, jianzhong: 550, moyan: 600, xuelian: 700, shuanghaigu: 750, xuandu: 850, suoyaota: 700, xinmo: 900 })[p.fb] || 1;
            if (me.level < needLv) { me.level = needLv; me.recount(); me.hp = me.max_hp; me.mp = me.max_mp; }
            const rr = await walkFB(p.fb, 0);
            check("副本「" + (AREA.Get_FB(p.fb) || {}).name + "」通关（" + p.fb + "）", rr.ok && !!me.query_temp("fbclear_" + p.fb), "killed=" + rr.killed + " room=" + (me.environment && me.environment.path));
        } else {
            if (me.level < p.tupo) { me.level = p.tupo; me.recount(); }
            me.moveto("qingwu/kouxuantai"); await sleep(40);
            me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
            await cmd("tupo"); await sleep(80);
            let w = 0;
            for (let i = 0; i < 6; i++) {
                const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
                if (!mobs.length) break;
                for (const m of mobs) { w++; m.hp = 0; try { m.die(me); } catch (e) { } }
                await sleep(120);
            }
            check("问心试炼 " + p.tupo + " 级通过", w >= 3 && !!me.query_temp("tupo_ok_" + p.tupo), "波数=" + w + " room=" + (me.environment && me.environment.path));
        }
        const before = me.query_temp("main_step", 1);
        const finOut = await cmd("task main fin");
        const after = me.query_temp("main_step", 1);
        const isFirstOf18 = (p.step === 18 && p.fb === "xuandu");
        const okStep = isFirstOf18 ? (after === before) : (after === before + 1);
        check("主线第" + p.step + "步收取成功（main_step " + before + "→" + after + "）", okStep, String(finOut).replace(/\n/g, " ").slice(0, 80));
    }
    check("主线「问天九叩」18 步全部完成", me.query_temp("main_step") === 19, "main_step=" + me.query_temp("main_step"));
    check("获得称号「问天者」与橙品书、道心套", !!me.query_title && (me.query_title("main") === "问天者") && !!me.find_obj_bypath("book/book#jiuyou_shitian") && !!me.find_obj_bypath("eq/xinmo/yi"),
        "title=" + (me.query_title && me.query_title("main")));

    /* ---------- 10. 每日悬赏 daily ---------- */
    // 重置今天的计数，确保从 0 开始测
    me.remove_temp("daily_day"); me.remove_temp("daily_fb"); me.remove_temp("daily_clear"); me.remove_temp("daily_cnt");
    const dst = send("tasks").join("\n");
    check("除墟令每日自动出令", /除墟令/.test(dst));
    const targetFb = me.query_temp("daily_fb");
    log("    今日除墟令指向：" + targetFb);
    const r3 = await walkFB(targetFb, 0);
    check("除墟令目标副本通关并记 daily_clear", !!me.query_temp("daily_clear"), "ok=" + r3.ok);
    const m0 = me.money; const xj0 = (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count;
    await cmd("task daily fin");
    await sleep(30);
    check("除墟令缴令领赏（玄晶/灵石入账，计数+1）", me.query_temp("daily_cnt", 0) === 1 && (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count > xj0 && me.money >= m0,
        "cnt=" + me.query_temp("daily_cnt", 0) + " xj " + xj0 + "→" + (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count);

    /* ---------- 11. v0.2 凝真卷（1000–2000） ---------- */
    check("心魔劫通关后解锁 v0.2 入口（temp.fb≥12）", me.query_temp("fb", 0) >= 12, "fb=" + me.query_temp("fb", 0));
    let tk2 = sendStr("tasks");
    check("任务栏出现第二卷「凝真卷」", /凝真卷（1\/13）/.test(tk2));
    const plan2 = [
        { step: 1, tupo: 1000 },
        { step: 2, fb: "yujie", needLv: 1000 },
        { step: 3, tupo: 1100 },
        { step: 4, fb: "xiyuan", needLv: 1150 },
        { step: 5, tupo: 1300 },
        { step: 6, fb: "bishui", needLv: 1300 },
        { step: 7, tupo: 1500 },
        { step: 8, fb: "guanxing", needLv: 1450 },
        { step: 9, tupo: 1700 },
        { step: 10, fb: "huozhong", needLv: 1600 },
        { step: 11, tupo: 1900 },
        { step: 12, fb: "wentianlu", needLv: 1800 },
        { step: 13, tupo: 2000 }
    ];
    for (const p of plan2) {
        if (p.fb) {
            if (me.level < p.needLv) { me.level = p.needLv; me.recount(); me.hp = me.max_hp; me.mp = me.max_mp; }
            me.set_temp("ex_jl", 0); me.set_temp("ad_jl", 0); // 重置精力（长程实机脚本多次进出副本）
            const rr = await walkFB(p.fb, 0);
            check("副本「" + (AREA.Get_FB(p.fb) || {}).name + "」通关（" + p.fb + "）", rr.ok && !!me.query_temp("fbclear_" + p.fb), "killed=" + rr.killed);
        } else {
            if (me.level < p.tupo) { me.level = p.tupo; me.recount(); }
            me.moveto("qingwu/kouxuantai"); await sleep(40);
            me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
            await cmd("tupo"); await sleep(80);
            let w = 0;
            for (let i = 0; i < 6; i++) {
                const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
                if (!mobs.length) break;
                for (const m of mobs) { w++; m.hp = 0; try { m.die(me); } catch (e) { } }
                await sleep(120);
            }
            check("问心试炼 " + p.tupo + " 级通过", w >= 3 && !!me.query_temp("tupo_ok_" + p.tupo), "波数=" + w);
        }
        const before = me.query_temp("main2_step", 1);
        await cmd("task main2 fin");
        const after = me.query_temp("main2_step", 1);
        check("凝真卷第" + p.step + "步收取（main2_step " + before + "→" + after + "）", after === before + 1);
    }
    check("凝真卷 13 步全部完成 + 称号「问鼎者」", me.query_temp("main2_step") === 14 && me.query_title && me.query_title("main2") === "问鼎者", "title=" + (me.query_title && me.query_title("main2")));
    /* 橙/红品参悟门槛 */
    const fakeNew = { query_temp: () => 0, query_skill: () => 0, notify: () => { }, notify_fail: () => { } };
    check("橙品门槛：未过问心 1500 不可参悟（大梦斩愁刀/覆海翻天掌）",
        SKILL.get("dameng_zhanchou_dao").do_learn(fakeNew) === false && SKILL.get("fuhai_fantian_zhang").do_learn(fakeNew) === false);
    check("红品门槛：未过问心 2000 不可参悟、武枢火候不足亦不可参悟",
        SKILL.get("zhoutian_xingyun_jian").do_learn(fakeNew) === false && SKILL.get("jieyu_buzhou_jing").do_learn(fakeNew) === false);
    me.set_skill("sword", 700);
    check("红品：剑枢不足 1500 层即便过了 2000 问心也不可参悟",
        SKILL.get("zhoutian_xingyun_jian").do_learn(me) === false);
    me.set_skill("sword", 1600);
    me.set_skill("force", 1600);
    check("红品：问心 2000 + 对应武枢 1500 层，可参悟《周天星陨剑典》《劫余不周经》",
        SKILL.get("zhoutian_xingyun_jian").do_learn(me) && SKILL.get("jieyu_buzhou_jing").do_learn(me));
    check("v0.2 新副本共 6 个均有通关标记", ["yujie", "xiyuan", "bishui", "guanxing", "huozhong", "wentianlu"].every(id => !!me.query_temp("fbclear_" + id)));

    /* ---------- 12. v0.3 渡虚卷（2000–3000） ---------- */
    let tk3 = sendStr("tasks");
    check("任务栏出现第三卷「渡虚卷」", /渡虚卷（1\/12）/.test(tk3));
    const plan3 = [
        { step: 1, tupo: 2100 },
        { step: 2, fb: "tianmen", needLv: 2000 },
        { step: 3, tupo: 2300 },
        { step: 4, fb: "yunmeng", needLv: 2150 },
        { step: 5, tupo: 2500 },
        { step: 6, fb: "leichi", needLv: 2300 },
        { step: 7, tupo: 2700 },
        { step: 8, fb: "xuanpu", needLv: 2450 },
        { step: 9, tupo: 2900 },
        { step: 10, fb: "ziwei", needLv: 2600 },
        { step: 11, fb: "duxu", needLv: 2800 },
        { step: 12, tupo: 3000 }
    ];
    for (const p of plan3) {
        if (p.fb) {
            if (me.level < p.needLv) { me.level = p.needLv; me.recount(); me.hp = me.max_hp; me.mp = me.max_mp; }
            const rr = await walkFB(p.fb, 0);
            check("副本「" + (AREA.Get_FB(p.fb) || {}).name + "」通关（" + p.fb + "）", rr.ok && !!me.query_temp("fbclear_" + p.fb), "killed=" + rr.killed + (rr.ok ? "" : " out=" + (rr.out || "").slice(0, 300)));
        } else {
            if (me.level < p.tupo) { me.level = p.tupo; me.recount(); }
            me.moveto("qingwu/kouxuantai"); await sleep(40);
            me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
            await cmd("tupo"); await sleep(80);
            let w = 0;
            for (let i = 0; i < 6; i++) {
                const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
                if (!mobs.length) break;
                for (const m of mobs) { w++; m.hp = 0; try { m.die(me); } catch (e) { } }
                await sleep(120);
            }
            check("问心试炼 " + p.tupo + " 级通过", w >= 3 && !!me.query_temp("tupo_ok_" + p.tupo), "波数=" + w);
        }
        const before = me.query_temp("main3_step", 1);
        await cmd("task main3 fin");
        const after = me.query_temp("main3_step", 1);
        check("渡虚卷第" + p.step + "步收取（main3_step " + before + "→" + after + "）", after === before + 1);
    }
    check("渡虚卷 12 步全部完成 + 称号「渡虚者」", me.query_temp("main3_step") === 13 && me.query_title && me.query_title("main3") === "渡虚者", "title=" + (me.query_title && me.query_title("main3")));
    check("v0.3 新副本共 6 个均有通关标记", ["tianmen", "yunmeng", "leichi", "xuanpu", "ziwei", "duxu"].every(id => !!me.query_temp("fbclear_" + id)));
    check("渡虚卷橙品门槛：未过问心 2500 不可参悟（太初定柱棍/凌虚无影步）",
        SKILL.get("taichu_dingzhu_gun").do_learn(fakeNew) === false && SKILL.get("lingxu_wuying_bu").do_learn(fakeNew) === false);
    check("渡虚卷红品门槛：未过问心 3000 不可参悟（劫尽焚天刀/太一归墟印）",
        SKILL.get("jiejin_fentian_dao").do_learn(fakeNew) === false && SKILL.get("taiyi_guixu_yin").do_learn(fakeNew) === false);
    me.set_skill("blade", 2100); me.set_skill("unarmed", 2100);
    check("红品·卷中：刀/掌武枢不足 2200 层即便过了 3000 问心也不可参悟",
        SKILL.get("jiejin_fentian_dao").do_learn(me) === false && SKILL.get("taiyi_guixu_yin").do_learn(me) === false);
    me.set_skill("blade", 2300); me.set_skill("unarmed", 2300); me.set_skill("club", 1700); me.set_skill("dodge", 1700);
    check("红品·卷中：问心 3000 + 对应武枢 2200 层，可参悟《劫尽焚天刀》《太一归墟印》；橙品过 2500 问心 + 武枢 1600 可参悟《太初定柱棍》《凌虚无影步》",
        SKILL.get("jiejin_fentian_dao").do_learn(me) && SKILL.get("taiyi_guixu_yin").do_learn(me) && SKILL.get("taichu_dingzhu_gun").do_learn(me) && SKILL.get("lingxu_wuying_bu").do_learn(me));

    /* ---------- 13. v0.4 御虚卷（3000–4000） ---------- */
    let tk4 = sendStr("tasks");
    check("任务栏出现第四卷「御虚卷」", /御虚卷（1\/12）/.test(tk4));
    const plan4 = [
        { step: 1, tupo: 3100 },
        { step: 2, fb: "xuhai", needLv: 3100 },
        { step: 3, tupo: 3300 },
        { step: 4, fb: "kunwu", needLv: 3300 },
        { step: 5, tupo: 3500 },
        { step: 6, fb: "fusang", needLv: 3500 },
        { step: 7, tupo: 3700 },
        { step: 8, fb: "juntian", needLv: 3700 },
        { step: 9, tupo: 3900 },
        { step: 10, fb: "ruoshui", needLv: 3900 },
        { step: 11, fb: "guixu", needLv: 3900 },
        { step: 12, tupo: 4000 }
    ];
    for (const p of plan4) {
        if (p.fb) {
            if (me.level < p.needLv) { me.level = p.needLv; me.recount(); me.hp = me.max_hp; me.mp = me.max_mp; }
            me.set_temp("ex_jl", 0); me.set_temp("ad_jl", 0);
            const rr = await walkFB(p.fb, 0);
            check("副本「" + (AREA.Get_FB(p.fb) || {}).name + "」通关（" + p.fb + "）", rr.ok && !!me.query_temp("fbclear_" + p.fb), "killed=" + rr.killed + (rr.ok ? "" : " out=" + (rr.out || "").slice(0, 300)));
        } else {
            if (me.level < p.tupo) { me.level = p.tupo; me.recount(); }
            me.moveto("qingwu/kouxuantai"); await sleep(40);
            me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
            await cmd("tupo"); await sleep(80);
            let w = 0;
            for (let i = 0; i < 6; i++) {
                const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
                if (!mobs.length) break;
                for (const m of mobs) { w++; m.hp = 0; try { m.die(me); } catch (e) { } }
                await sleep(120);
            }
            check("问心试炼 " + p.tupo + " 级通过", w >= 3 && !!me.query_temp("tupo_ok_" + p.tupo), "波数=" + w);
        }
        const before = me.query_temp("main4_step", 1);
        await cmd("task main4 fin");
        const after = me.query_temp("main4_step", 1);
        check("御虚卷第" + p.step + "步收取（main4_step " + before + "→" + after + "）", after === before + 1);
    }
    check("御虚卷 12 步全部完成 + 称号「御虚者」", me.query_temp("main4_step") === 13 && me.query_title && me.query_title("main4") === "御虚者", "title=" + (me.query_title && me.query_title("main4")));
    check("v0.4 新副本共 6 个均有通关标记", ["xuhai", "kunwu", "fusang", "juntian", "ruoshui", "guixu"].every(id => !!me.query_temp("fbclear_" + id)));
    /* 御虚卷橙品门槛：问心 3500 + 对应武枢 2400 */
    check("御虚卷橙品门槛：未过问心 3500 不可参悟（焚穹贯日枪/缚天系地索/昆仑镇阙诀）",
        SKILL.get("fenqiong_guanri_qiang").do_learn(fakeNew) === false && SKILL.get("futian_xidi_suo").do_learn(fakeNew) === false && SKILL.get("kunlun_zhenque_jue").do_learn(fakeNew) === false);
    me.set_skill("staff", 1000); me.set_skill("whip", 1000); me.set_skill("parry", 1000);
    check("御虚卷橙品：武枢不足 2400 层即便过了 3500 问心也不可参悟",
        SKILL.get("fenqiong_guanri_qiang").do_learn(me) === false && SKILL.get("futian_xidi_suo").do_learn(me) === false && SKILL.get("kunlun_zhenque_jue").do_learn(me) === false);
    me.set_skill("staff", 2500); me.set_skill("whip", 2500); me.set_skill("parry", 2500);
    check("御虚卷橙品：问心 3500 + 对应武枢 2400 层，可参悟《焚穹贯日枪》《缚天系地索》《昆仑镇阙诀》",
        SKILL.get("fenqiong_guanri_qiang").do_learn(me) && SKILL.get("futian_xidi_suo").do_learn(me) && SKILL.get("kunlun_zhenque_jue").do_learn(me));
    /* 悟道第六道「势」 */
    const ptS = me.query_temp("wudao_pt", 0);
    me.set_temp("wudao_pt", ptS + 2);
    const bj0 = me.query_prop("bj_per"), bjsh0 = me.query_prop("add_bjsh_per");
    const shiOut = await cmd("wudao 势 1");
    check("悟道第六道「势」可投点且生效（暴击 +1%、暴伤 +3%）",
        me.query_temp("wudao_shi", 0) === 1 && me.query_prop("bj_per") >= bj0 + 1 && me.query_prop("add_bjsh_per") >= bjsh0 + 3,
        "bj_per " + bj0 + "→" + me.query_prop("bj_per") + " add_bjsh_per " + bjsh0 + "→" + me.query_prop("add_bjsh_per"));
    const wdShi = await cmd("wudao 势 1");
    check("悟道「势」面板说明已列出第六途", /势——审时度势之眼/.test(String(wdShi) + sendStr("wudao")));
    /* 同脉进阶 6 阶（红品）门槛：2200 级 / 90 石 */
    const BAL4 = WORLD.BAL || (WORLD.GAME && WORLD.GAME.BAL) || null;
    check("v0.4 底座：六阶进阶门槛 2200 级 / 90 石（等级上限随卷次递增）",
        WORLD.BAL && WORLD.BAL.MAX_LEVEL >= 4000 && WORLD.BAL.jinjieLevel[6] === 2200 && WORLD.BAL.jinjieCost[6] === 90,
        "MAX=" + (WORLD.BAL && WORLD.BAL.MAX_LEVEL) + " lv6=" + (WORLD.BAL && WORLD.BAL.jinjieLevel[6]) + " cost6=" + (WORLD.BAL && WORLD.BAL.jinjieCost[6]));
    /* 新增每日悬赏池已含 v0.4 六副本 */
    const dailyObj = (WORLD.TASKS || []).find(t => t.id === "daily");
    check("除墟令池已含 v0.4 六处副本", !!dailyObj && ["xuhai", "kunwu", "fusang", "juntian", "ruoshui", "guixu"].every(id => (dailyObj.POOL || []).indexOf(id) >= 0) && !!dailyObj.flavor.guixu);

    /* ---------- 14. v0.5 合道卷（4000–5000） ---------- */
    let tk5 = sendStr("tasks");
    check("任务栏出现第五卷「合道卷」", /合道卷（1\/12）/.test(tk5));
    const plan5 = [
        { step: 1, tupo: 4100 },
        { step: 2, fb: "tianyuan", needLv: 4100 },
        { step: 3, tupo: 4300 },
        { step: 4, fb: "daye", needLv: 4150 },
        { step: 5, tupo: 4500 },
        { step: 6, fb: "hanqing", needLv: 4300 },
        { step: 7, tupo: 4700 },
        { step: 8, fb: "changye", needLv: 4450 },
        { step: 9, tupo: 4900 },
        { step: 10, fb: "wangyan", needLv: 4600 },
        { step: 11, fb: "tianlv", needLv: 4800 },
        { step: 12, tupo: 5000 }
    ];
    for (const p of plan5) {
        if (p.fb) {
            if (me.level < p.needLv) { me.level = p.needLv; me.recount(); me.hp = me.max_hp; me.mp = me.max_mp; }
            me.set_temp("ex_jl", 0); me.set_temp("ad_jl", 0);
            const rr = await walkFB(p.fb, 0);
            check("副本「" + (AREA.Get_FB(p.fb) || {}).name + "」通关（" + p.fb + "）", rr.ok && !!me.query_temp("fbclear_" + p.fb), "killed=" + rr.killed + (rr.ok ? "" : " out=" + (rr.out || "").slice(0, 300)));
        } else {
            if (me.level < p.tupo) { me.level = p.tupo; me.recount(); }
            me.moveto("qingwu/kouxuantai"); await sleep(40);
            me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
            await cmd("tupo"); await sleep(80);
            let w = 0;
            for (let i = 0; i < 6; i++) {
                const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
                if (!mobs.length) break;
                for (const m of mobs) { w++; m.hp = 0; try { m.die(me); } catch (e) { } }
                await sleep(120);
            }
            check("问心试炼 " + p.tupo + " 级通过", w >= 3 && !!me.query_temp("tupo_ok_" + p.tupo), "波数=" + w);
        }
        const before = me.query_temp("main5_step", 1);
        await cmd("task main5 fin");
        const after = me.query_temp("main5_step", 1);
        check("合道卷第" + p.step + "步收取（main5_step " + before + "→" + after + "）", after === before + 1, "step=" + before + "→" + after);
    }
    check("合道卷 12 步全部完成 + 称号「合道者」", me.query_temp("main5_step") === 13 && me.query_title && me.query_title("main5") === "合道者", "title=" + (me.query_title && me.query_title("main5")));
    check("v0.5 新副本共 6 个均有通关标记", ["tianyuan", "daye", "hanqing", "changye", "wangyan", "tianlv"].every(id => !!me.query_temp("fbclear_" + id)));
    check("合道卷新武学 15 本均已载入", ["yizi_luotian", "tunzi_shiyuan_jue", "tianxin_shoulu_jue", "bailian_cuifeng_qiang", "chunqiu_bixiao_zhang", "weibian_sanjue_suo", "tunye_shideng_jue", "shouye_zhangeng_dao", "dangtou_banghe_gun", "nianhua_yixiao_zhang", "tianlv_feigui", "xuanlv_duanzui_qiang", "taishang_buzheng_jing", "dayan_hedao_gun", "tianxian_suo"].every(id => !!SKILL.get(id)));
    /* 合道卷橙品门槛：问心 4500 + 对应武枢 2800 */
    check("合道卷橙品门槛：未过问心 4500 不可参悟（天律飞规/悬律断罪枪/太上不争经）",
        SKILL.get("tianlv_feigui").do_learn(fakeNew) === false && SKILL.get("xuanlv_duanzui_qiang").do_learn(fakeNew) === false && SKILL.get("taishang_buzheng_jing").do_learn(fakeNew) === false);
    me.set_skill("throwing", 1000); me.set_skill("staff", 1000); me.set_skill("parry", 1000);
    check("合道卷橙品：武枢不足 2800 层即便过了 4500 问心也不可参悟",
        SKILL.get("tianlv_feigui").do_learn(me) === false && SKILL.get("xuanlv_duanzui_qiang").do_learn(me) === false && SKILL.get("taishang_buzheng_jing").do_learn(me) === false);
    me.set_skill("throwing", 2900); me.set_skill("staff", 2900); me.set_skill("parry", 2900);
    check("合道卷橙品：问心 4500 + 对应武枢 2800 层，可参悟《天律飞规》《悬律断罪枪》《太上不争经》",
        SKILL.get("tianlv_feigui").do_learn(me) && SKILL.get("xuanlv_duanzui_qiang").do_learn(me) && SKILL.get("taishang_buzheng_jing").do_learn(me));
    /* 红品·卷上门槛：问心 5000 + 对应武枢 3000 */
    check("红品·卷上：未过问心 5000 不可参悟（大衍合道棍/天宪索）",
        SKILL.get("dayan_hedao_gun").do_learn(fakeNew) === false && SKILL.get("tianxian_suo").do_learn(fakeNew) === false);
    me.set_skill("club", 1000); me.set_skill("whip", 1000);
    check("红品·卷上：棍/索武枢不足 3000 层即便过了 5000 问心也不可参悟",
        SKILL.get("dayan_hedao_gun").do_learn(me) === false && SKILL.get("tianxian_suo").do_learn(me) === false);
    me.set_skill("club", 3100); me.set_skill("whip", 3100);
    check("红品·卷上：问心 5000 + 对应武枢 3000 层，可参悟《大衍合道棍》《天宪索》",
        SKILL.get("dayan_hedao_gun").do_learn(me) && SKILL.get("tianxian_suo").do_learn(me));
    /* v0.5 底座 */
    check("v0.5 底座：MAX_LEVEL≥5000、问心节点含 5000",
        WORLD.BAL && WORLD.BAL.MAX_LEVEL >= 5000 && (WORLD.BAL.tupoNodes || []).indexOf(5000) >= 0,
        "MAX=" + (WORLD.BAL && WORLD.BAL.MAX_LEVEL));
    /* 除墟令池已含 v0.5 六副本 */
    check("除墟令池已含 v0.5 六处副本", !!dailyObj && ["tianyuan", "daye", "hanqing", "changye", "wangyan", "tianlv"].every(id => (dailyObj.POOL || []).indexOf(id) >= 0) && !!dailyObj.flavor.tianlv);


    /* ---------- 15. v0.6 问鼎卷（5000–6000） ---------- */
    let tk6 = sendStr("tasks");
    check("任务栏出现第六卷「问鼎卷」", /问鼎卷（1\/12）/.test(tk6));
    const plan6 = [
        { step: 1, tupo: 5100 },
        { step: 2, fb: "changgeng", needLv: 5000 },
        { step: 3, tupo: 5300 },
        { step: 4, fb: "wuyiguan", needLv: 5150 },
        { step: 5, tupo: 5500 },
        { step: 6, fb: "zhaodan", needLv: 5300 },
        { step: 7, fb: "wangji", needLv: 5450 },
        { step: 8, tupo: 5700 },
        { step: 9, fb: "wanren", needLv: 5600 },
        { step: 10, tupo: 5900 },
        { step: 11, fb: "wending", needLv: 5800 },
        { step: 12, tupo: 6000 }
    ];
    for (const p of plan6) {
        if (p.fb) {
            if (me.level < p.needLv) { me.level = p.needLv; me.recount(); me.hp = me.max_hp; me.mp = me.max_mp; }
            me.set_temp("ex_jl", 0); me.set_temp("ad_jl", 0);
            const rr = await walkFB(p.fb, 0);
            check("副本「" + (AREA.Get_FB(p.fb) || {}).name + "」通关（" + p.fb + "）", rr.ok && !!me.query_temp("fbclear_" + p.fb), "killed=" + rr.killed + (rr.ok ? "" : " out=" + (rr.out || "").slice(0, 300)));
        } else {
            if (me.level < p.tupo) { me.level = p.tupo; me.recount(); }
            me.moveto("qingwu/kouxuantai"); await sleep(40);
            me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
            await cmd("tupo"); await sleep(80);
            let w = 0;
            for (let i = 0; i < 6; i++) {
                const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
                if (!mobs.length) break;
                for (const m of mobs) { w++; m.hp = 0; try { m.die(me); } catch (e) { } }
                await sleep(120);
            }
            check("问心试炼 " + p.tupo + " 级通过", w >= 3 && !!me.query_temp("tupo_ok_" + p.tupo), "波数=" + w);
        }
        const before = me.query_temp("main6_step", 1);
        await cmd("task main6 fin");
        const after = me.query_temp("main6_step", 1);
        check("问鼎卷第" + p.step + "步收取（main6_step " + before + "→" + after + "）", after === before + 1, "step=" + before + "→" + after);
    }
    check("问鼎卷 12 步全部完成 + 称号「问鼎者」", me.query_temp("main6_step") === 13 && me.query_title && me.query_title("main6") === "问鼎者", "title=" + (me.query_title && me.query_title("main6")));
    check("v0.6 新副本共 6 个均有通关标记", ["changgeng", "wuyiguan", "zhaodan", "wangji", "wanren", "wending"].every(id => !!me.query_temp("fbclear_" + id)));
    check("问鼎卷新武学 15 本均已载入", ["changgeng_zhui", "xingcha_duhai_bu", "tongze_jue", "tongpao_dao", "zhaodan_jianxin_jing", "zhaodan_suo", "wangji_oubu", "wangji_wuxin_zhang", "wanren_kaishan_gun", "wanren_chuanyun_qiang", "zhending_jian_jing", "baoyi_wending_jing", "pengding_tunyuan_jue", "wending_zhanchendao", "jiuding_xuangang_suo"].every(id => !!SKILL.get(id)));
    /* 问鼎卷橙品门槛：问心 5500/5700/5900 + 对应武枢 3200/3400/3600 */
    check("问鼎卷橙品门槛：未过对应问心不可参悟（忘机无心掌/万仞穿云枪/烹鼎吞元诀/问鼎斩尘刀/九鼎悬纲索）",
        SKILL.get("wangji_wuxin_zhang").do_learn(fakeNew) === false && SKILL.get("wanren_chuanyun_qiang").do_learn(fakeNew) === false && SKILL.get("pengding_tunyuan_jue").do_learn(fakeNew) === false && SKILL.get("wending_zhanchendao").do_learn(fakeNew) === false && SKILL.get("jiuding_xuangang_suo").do_learn(fakeNew) === false);
    me.set_skill("unarmed", 1000); me.set_skill("staff", 1000); me.set_skill("bite", 1000); me.set_skill("blade", 1000); me.set_skill("whip", 1000);
    check("问鼎卷橙品：武枢不足 3200/3400/3600 层即便过了问心也不可参悟",
        SKILL.get("wangji_wuxin_zhang").do_learn(me) === false && SKILL.get("wanren_chuanyun_qiang").do_learn(me) === false && SKILL.get("pengding_tunyuan_jue").do_learn(me) === false && SKILL.get("wending_zhanchendao").do_learn(me) === false && SKILL.get("jiuding_xuangang_suo").do_learn(me) === false);
    me.set_skill("unarmed", 3300); me.set_skill("staff", 3500); me.set_skill("bite", 3700); me.set_skill("blade", 3700); me.set_skill("whip", 3700);
    check("问鼎卷橙品：对应问心 + 武枢达标，可参悟五本橙品",
        SKILL.get("wangji_wuxin_zhang").do_learn(me) && SKILL.get("wanren_chuanyun_qiang").do_learn(me) && SKILL.get("pengding_tunyuan_jue").do_learn(me) && SKILL.get("wending_zhanchendao").do_learn(me) && SKILL.get("jiuding_xuangang_suo").do_learn(me));
    /* v0.6 底座 */
    check("v0.6 底座：MAX_LEVEL≥6000、MAX_SKILL_LEVEL≥6000、问心节点含 6000",
        WORLD.BAL && WORLD.BAL.MAX_LEVEL >= 6000 && WORLD.BAL.MAX_SKILL_LEVEL >= 6000 && (WORLD.BAL.tupoNodes || []).indexOf(6000) >= 0,
        "MAX=" + (WORLD.BAL && WORLD.BAL.MAX_LEVEL) + " MAXSK=" + (WORLD.BAL && WORLD.BAL.MAX_SKILL_LEVEL));
    check("v0.6 问心节点至少 36 个（0–6000，每千级 6 个节点）", (WORLD.BAL.tupoNodes || []).length >= 36, "len=" + (WORLD.BAL.tupoNodes || []).length);
    /* 除墟令池：收录五处普通 v0.6 副本，组队副本 wending 不入池 */
    check("除墟令池已含 v0.6 五处普通副本且组队副本问鼎台不入池", !!dailyObj && ["changgeng", "wuyiguan", "zhaodan", "wangji", "wanren"].every(id => (dailyObj.POOL || []).indexOf(id) >= 0) && !!dailyObj.flavor.wending && (dailyObj.POOL || []).indexOf("wending") < 0);
    check("问鼎台标记为组队副本（is_multi）", !!(AREA.Get_FB("wending") && AREA.Get_FB("wending").is_multi));
    /* 忘机掌套（无兵刃型武器）可正常装备并识别为拳脚兵刃 */
    me.add_obj("eq/wangji/zhang", 1);
    let zwObj = me.find_obj_bypath("eq/wangji/zhang");
    let zwEquip = zwObj ? (me.equip(zwObj) != false) : false;
    check("忘机套武器「忘机掌套」(unarmed 型) 可装备且 query_weapon_type 为 unarmed", zwEquip && !!(me.query_weapon_type && me.query_weapon_type() === "unarmed"), "zwEquip=" + zwEquip + " wt=" + (me.query_weapon_type && me.query_weapon_type()));
    if (zwEquip) me.unequip(zwObj);


    /* ---------- 16. v0.7 太虚卷（6000–7000） ---------- */
    let tk7 = sendStr("tasks");
    check("任务栏出现第七卷「太虚卷」", /太虚卷（1\/12）/.test(tk7));
    const plan7 = [
        { step: 1, tupo: 6100 },
        { step: 2, fb: "xingjin", needLv: 6000 },
        { step: 3, tupo: 6300 },
        { step: 4, fb: "kongsang", needLv: 6150 },
        { step: 5, tupo: 6500 },
        { step: 6, fb: "bailu", needLv: 6300 },
        { step: 7, fb: "guihe", needLv: 6450 },
        { step: 8, tupo: 6700 },
        { step: 9, fb: "wuhe", needLv: 6600 },
        { step: 10, tupo: 6900 },
        { step: 11, fb: "taixu", needLv: 6800 },
        { step: 12, tupo: 7000 }
    ];
    for (const p of plan7) {
        if (p.fb) {
            if (me.level < p.needLv) { me.level = p.needLv; me.recount(); me.hp = me.max_hp; me.mp = me.max_mp; }
            me.set_temp("ex_jl", 0); me.set_temp("ad_jl", 0);
            const rr = await walkFB(p.fb, 0);
            check("副本「" + (AREA.Get_FB(p.fb) || {}).name + "」通关（" + p.fb + "）", rr.ok && !!me.query_temp("fbclear_" + p.fb), "killed=" + rr.killed + (rr.ok ? "" : " out=" + (rr.out || "").slice(0, 300)));
        } else {
            if (me.level < p.tupo) { me.level = p.tupo; me.recount(); }
            me.moveto("qingwu/kouxuantai"); await sleep(40);
            me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
            await cmd("tupo"); await sleep(80);
            let w = 0;
            for (let i = 0; i < 6; i++) {
                const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0);
                if (!mobs.length) break;
                for (const m of mobs) { w++; m.hp = 0; try { m.die(me); } catch (e) { } }
                await sleep(120);
            }
            check("问心试炼 " + p.tupo + " 级通过", w >= 3 && !!me.query_temp("tupo_ok_" + p.tupo), "波数=" + w);
        }
        const before7 = me.query_temp("main7_step", 1);
        await cmd("task main7 fin");
        const after7 = me.query_temp("main7_step", 1);
        check("太虚卷第" + p.step + "步收取（main7_step " + before7 + "→" + after7 + "）", after7 === before7 + 1, "step=" + before7 + "→" + after7);
    }
    check("太虚卷 12 步全部完成 + 称号「太虚者」", me.query_temp("main7_step") === 13 && me.query_title && me.query_title("main7") === "太虚者", "title=" + (me.query_title && me.query_title("main7")));
    check("v0.7 新副本共 6 个均有通关标记", ["xingjin", "kongsang", "bailu", "guihe", "wuhe", "taixu"].every(id => !!me.query_temp("fbclear_" + id)));
    check("太虚卷新武学 15 本均已载入", ["shijin_jue", "kongzhi_zhang", "huijin_bu", "kongsang_jian", "bailu_chuanlin_qiang", "kongsang_yinsi_jing", "bailu_zhandao", "chenglu_jianxin_jing", "guihe_zhang", "wuhe_tunxu_jue", "wuhe_chansi_suo", "taixu_baoyi_jing", "taixu_yijian_jing", "dayan_wuliang_gun", "tianxian_wuji_suo"].every(id => !!SKILL.get(id)));
    /* 太虚卷橙品门槛：问心 6700/6900 + 对应武枢 3900/4100 */
    check("太虚卷橙品门槛：未过对应问心不可参悟（无何吞虚诀/无何缠丝索/太虚抱一经/太虚一剑经）",
        SKILL.get("wuhe_tunxu_jue").do_learn(fakeNew) === false && SKILL.get("wuhe_chansi_suo").do_learn(fakeNew) === false && SKILL.get("taixu_baoyi_jing").do_learn(fakeNew) === false && SKILL.get("taixu_yijian_jing").do_learn(fakeNew) === false);
    me.set_skill("bite", 1000); me.set_skill("whip", 1000); me.set_skill("force", 1000); me.set_skill("sword", 1000);
    check("太虚卷橙品：武枢不足 3900/4100 层即便过了问心也不可参悟",
        SKILL.get("wuhe_tunxu_jue").do_learn(me) === false && SKILL.get("wuhe_chansi_suo").do_learn(me) === false && SKILL.get("taixu_baoyi_jing").do_learn(me) === false && SKILL.get("taixu_yijian_jing").do_learn(me) === false);
    me.set_skill("bite", 4000); me.set_skill("whip", 4200); me.set_skill("force", 4000); me.set_skill("sword", 4200);
    check("太虚卷橙品：对应问心 + 武枢达标，可参悟四本橙品",
        SKILL.get("wuhe_tunxu_jue").do_learn(me) && SKILL.get("wuhe_chansi_suo").do_learn(me) && SKILL.get("taixu_baoyi_jing").do_learn(me) && SKILL.get("taixu_yijian_jing").do_learn(me));
    /* 太虚卷红·下卷门槛：问心 7000 + 对应武枢 4000（learn_condition） */
    check("太虚卷红·下卷门槛：未过 7000 问心不可参悟（大衍无量棍/天宪无极索）",
        SKILL.get("dayan_wuliang_gun").do_learn(fakeNew) === false && SKILL.get("tianxian_wuji_suo").do_learn(fakeNew) === false);
    me.set_skill("club", 1000); me.set_skill("whip", 1000);
    check("太虚卷红·下卷：武枢不足 4000 层即便过了 7000 问心也不可参悟",
        SKILL.get("dayan_wuliang_gun").do_learn(me) === false && SKILL.get("tianxian_wuji_suo").do_learn(me) === false);
    me.set_skill("club", 4100); me.set_skill("whip", 4100);
    check("太虚卷红·下卷：问心 7000 + 对应武枢 4000 层，可参悟《大衍无量棍》《天宪无极索》",
        SKILL.get("dayan_wuliang_gun").do_learn(me) && SKILL.get("tianxian_wuji_suo").do_learn(me));
    /* v0.7 底座 */
    check("v0.7 底座：MAX_LEVEL=7000、MAX_SKILL_LEVEL=7000、问心节点含 7000",
        WORLD.BAL && WORLD.BAL.MAX_LEVEL === 7000 && WORLD.BAL.MAX_SKILL_LEVEL === 7000 && (WORLD.BAL.tupoNodes || []).indexOf(7000) >= 0,
        "MAX=" + (WORLD.BAL && WORLD.BAL.MAX_LEVEL) + " MAXSK=" + (WORLD.BAL && WORLD.BAL.MAX_SKILL_LEVEL));
    check("v0.7 问心节点共 42 个（0–7000，每千级 6 个节点）", (WORLD.BAL.tupoNodes || []).length === 42, "len=" + (WORLD.BAL.tupoNodes || []).length);
    /* 除墟令池：收录五处普通 v0.7 副本，组队副本 taixu 不入池 */
    check("除墟令池已含 v0.7 五处普通副本且组队副本太虚阙不入池", !!dailyObj && ["xingjin", "kongsang", "bailu", "guihe", "wuhe"].every(id => (dailyObj.POOL || []).indexOf(id) >= 0) && !!dailyObj.flavor.wuhe && (dailyObj.POOL || []).indexOf("taixu") < 0);
    check("太虚阙标记为组队副本（is_multi）", !!(AREA.Get_FB("taixu") && AREA.Get_FB("taixu").is_multi));
    /* 归鹤套（unarmed 型武器）可正常装备 */
    me.add_obj("eq/guihe/zhang", 1);
    let ghObj = me.find_obj_bypath("eq/guihe/zhang");
    let ghEquip = ghObj ? (me.equip(ghObj) != false) : false;
    check("归鹤套武器「归鹤套」(unarmed 型) 可装备且 query_weapon_type 为 unarmed", ghEquip && !!(me.query_weapon_type && me.query_weapon_type() === "unarmed"), "ghEquip=" + ghEquip + " wt=" + (me.query_weapon_type && me.query_weapon_type()));
    if (ghEquip) me.unequip(ghObj);

    /* ---------- 17. v0.8 长线系统（玄枢盘 / 问心三变 / 赛季除墟令） ---------- */
    const GJ = WORLD.GOUJI;
    check("v0.8 玄枢盘模块载入：11 枢印 / 3 槽 / 3 系", !!GJ && Object.keys(GJ.HUBS).length === 11 && GJ.SLOTS.length === 3 && !!GJ.SYNC.bing && !!GJ.SYNC.qi && !!GJ.SYNC.ti);
    const gjKeys = Object.keys(GJ.HUBS).map(k => "gj_mark_" + k).concat(["gj_slot1", "gj_slot2", "gj_slot3"]);
    const gjOrigPt = me.query_temp("wudao_pt", 0);
    for (const k of gjKeys) me.remove_temp(k);
    me.set_temp("wudao_pt", 5);
    const qgj0 = me.query_prop("gj_per"), qfy0 = me.query_prop("fy_per"), qhp0 = me.query_prop("hp_per"),
        qbj0 = me.query_prop("bj_per"), qmz0 = me.query_prop("mz_per"), qds0 = me.query_prop("ds_per"), qdif0 = me.query_prop("diff_sh_per");
    let gOut = await cmd("gouji");
    check("gouji 查看：盘面列出十一枢印与三槽", /玄枢盘/.test(gOut) && /十一枢印/.test(gOut) && /天枢位/.test(gOut) && /地枢位/.test(gOut) && /人枢位/.test(gOut));
    gOut = await cmd("gouji ke sword");
    check("gouji ke sword：耗 1 悟道点铭刻剑诀印", me.query_temp("gj_mark_sword", 0) === 1 && me.query_temp("wudao_pt", 0) === 4, "pt=" + me.query_temp("wudao_pt", 0));
    gOut = await cmd("gouji ke sword");
    check("重复铭刻被拒且不再扣点", /早已铭刻/.test(gOut) && me.query_temp("wudao_pt", 0) === 4);
    gOut = await cmd("gouji put 1 sword");
    check("gouji put 1 sword：剑诀印入天枢位，盘面基础加成生效（攻+3%、命中+1%）",
        me.query_temp("gj_slot1") === "sword" && me.query_prop("gj_per") === qgj0 + 3 && me.query_prop("mz_per") === qmz0 + 1,
        "gj " + qgj0 + "→" + me.query_prop("gj_per") + " mz " + qmz0 + "→" + me.query_prop("mz_per"));
    /* 本命共鸣：剑诀正挂着武学 → 基础翻倍 */
    const enOk = me.enable_skill("sword", "qingming_jianlan");
    me.recount();
    const ntp = GJ.totalProps(me);
    const nativeOn = GJ.isNative(me, "sword") === true && ntp.gj_per === 6 && ntp.mz_per === 2;
    me.enable_skill("sword", null);
    me.recount();
    const otp = GJ.totalProps(me);
    check("本命共鸣：该武枢挂着已习得武学时枢印基础加成×2，卸下后复原",
        enOk === true && nativeOn && GJ.isNative(me, "sword") === false && otp.gj_per === 3 && otp.mz_per === 1,
        "enable_skill=" + enOk + " native=" + nativeOn + " on=" + JSON.stringify(ntp) + " off=" + JSON.stringify(otp));
    await cmd("gouji ke blade"); await cmd("gouji ke unarmed"); await cmd("gouji ke force");
    check("再铭刻刀法/拳掌/玄息三印：剩余悟道点 1", me.query_temp("wudao_pt", 0) === 1 && me.query_temp("gj_mark_blade") === 1 && me.query_temp("gj_mark_unarmed") === 1 && me.query_temp("gj_mark_force") === 1);
    await cmd("gouji put 2 blade"); await cmd("gouji put 3 unarmed");
    let synNow = GJ.synergies(me).map(x => x.name);
    let tpNow = GJ.totalProps(me);
    check("天·地同为兵系 → 触发「兵鸣」（攻+6%、暴+3%），合计：攻+14、暴+7、命+1",
        synNow.indexOf("兵鸣") >= 0 && synNow.indexOf("三才和鸣") < 0 && tpNow.gj_per === 14 && tpNow.bj_per === 7 && tpNow.mz_per === 1 &&
        me.query_prop("gj_per") === qgj0 + 14 && me.query_prop("bj_per") === qbj0 + 7,
        JSON.stringify(tpNow));
    /* 三才和鸣：把天枢位换成气系的玄息印 → 气/兵/体各据一位 */
    gOut = await cmd("gouji put 1 force");
    synNow = GJ.synergies(me).map(x => x.name);
    tpNow = GJ.totalProps(me);
    check("玄息印换入天枢位 → 触发「三才和鸣」（攻防气血暴命各+4%），旧印换下",
        me.query_temp("gj_slot1") === "force" && synNow.indexOf("三才和鸣") >= 0 && synNow.indexOf("兵鸣") < 0 &&
        tpNow.gj_per === 9 && tpNow.fy_per === 4 && tpNow.hp_per === 6 && tpNow.bj_per === 8 && tpNow.mz_per === 4 && tpNow.diff_sh_per === 1 &&
        me.query_prop("gj_per") === qgj0 + 9 && me.query_prop("hp_per") === qhp0 + 6 && me.query_prop("fy_per") === qfy0 + 4 && me.query_prop("mz_per") === qmz0 + 4,
        JSON.stringify(tpNow));
    /* 槽位等级门槛：临时降到 50 级，地/人位不可用 */
    me.level = 50; me.recount();
    gOut = await cmd("gouji put 2 sword");
    check("槽位等级门槛：50 级时「地枢位」未开启，拒绝入盘", /尚未开启/.test(gOut) && me.query_temp("gj_slot2") === "blade", gOut.replace(/\{[^}]*\}/g, "").slice(0, 80));
    me.level = 7000; me.recount(); me.hp = me.max_hp; me.mp = me.max_mp;
    gOut = await cmd("gouji off 3");
    check("gouji off 3 卸下拳掌印 → 三才和鸣散去、盘面属性回落",
        !me.query_temp("gj_slot3", "") && GJ.synergies(me).length === 0 && me.query_prop("gj_per") === qgj0 + 3 && me.query_prop("bj_per") === qbj0 + 2 && me.query_prop("hp_per") === qhp0 + 2,
        "gj=" + me.query_prop("gj_per") + " bj=" + me.query_prop("bj_per"));
    let infOut = sendStr("info");
    check("info 速览出现玄枢盘一行", /玄枢盘：天枢:玄息印 地枢:刀法印 人枢:空/.test(infOut), (infOut.match(/玄枢盘[^\n]*/) || [""])[0]);
    /* 收尾：清空盘面，恢复悟道点，不计入后续 */
    for (const k of gjKeys) me.remove_temp(k);
    me.set_temp("wudao_pt", gjOrigPt);
    me.recount(); me.hp = me.max_hp; me.mp = me.max_mp;

    /* —— 问心三变 —— */
    me.moveto("qingwu/kouxuantai"); await sleep(40);
    me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
    let wxOut = await cmd("wenxin");
    check("wenxin 查看：列出逆澜/照影/噬心三变与进度", /问心三变/.test(wxOut) && /逆澜/.test(wxOut) && /照影/.test(wxOut) && /噬心/.test(wxOut) && /参透进度/.test(wxOut));
    // 未通过的问心节点不可开变式
    me.remove_temp("tupo_ok_100");
    wxOut = await cmd("wenxin ni 100");
    me.set_temp("tupo_ok_100", 1);
    check("未通过的问心节点不可开问心变式", /尚未通过/.test(wxOut) && me.environment.path === "qingwu/kouxuantai");
    async function wxKillWaves() {
        let w = 0;
        for (let i = 0; i < 8; i++) {
            const mobs = (me.environment.items || []).filter(o => o.is_monster && o.hp > 0 && o.init_trial);
            if (!mobs.length) break;
            for (const m of mobs) { w++; m.hp = 0; try { m.die(me); } catch (e) { log("wx die err " + e.message); } }
            await sleep(130);
        }
        return w;
    }
    const ptW = me.query_temp("wudao_pt", 0);
    const stoneW = (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count;
    const xjW = (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count;
    /* 照影·反 */
    wxOut = await cmd("wenxin zhao 1000"); await sleep(80);
    let wxm = (me.environment.items || []).filter(o => o.is_monster && o.init_trial);
    let zm = wxm[0];
    check("wenxin zhao 1000 开启：进入问心台副本，心魔为「照影」变（常驻镜光 + 反伤）",
        wxm.length === 1 && zm.trial_variant === "zhao" && zm.trial_wave === 1 && zm.trial_node === 1000 && /照影/.test(zm.name) && zm.query_status("xz_wx_zhao") > 0 && !!zm.query_temp("reflect"),
        wxm.length ? ("name=" + zm.name + " ref=" + JSON.stringify(zm.query_temp("reflect"))) : (wxOut.slice(0, 120)));
    if (zm) {
        zm.hp = zm.max_hp; me.hp = me.max_hp;
        const dd = zm.damage(4000, me);
        const lost = me.max_hp - me.hp;
        check("照影反伤按 14% 结算（v0.8 修复反伤百分数写法，旧写法会按 1400% 反噬）",
            dd > 0 && lost > 0 && Math.abs(lost - Math.round(dd * 0.14)) <= 2 && lost < dd, "dealt=" + dd + " back=" + lost);
        me.hp = me.max_hp;
    }
    let wN = await wxKillWaves();
    check("照影三波连过：记 wx_ok_1000_zhao，首通发 悟道点+1 / 悟道石+2 / 玄晶+500，并送回叩玄台",
        wN >= 3 && me.query_temp("wx_ok_1000_zhao") === 1 && me.query_temp("wudao_pt", 0) === ptW + 1 &&
        (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === stoneW + 2 && (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count === xjW + 500 &&
        me.environment.path === "qingwu/kouxuantai",
        "waves=" + wN + " pt " + ptW + "→" + me.query_temp("wudao_pt", 0) + " room=" + (me.environment && me.environment.path));
    wxOut = await cmd("wenxin zhao 1000");
    check("已参过的变式不再开启、也不重复发奖", /已经参过/.test(wxOut) && me.query_temp("wudao_pt", 0) === ptW + 1 && me.environment.path === "qingwu/kouxuantai");
    /* 逆澜·疾 */
    wxOut = await cmd("wenxin ni 1000"); await sleep(80);
    wxm = (me.environment.items || []).filter(o => o.is_monster && o.init_trial);
    check("wenxin ni 1000 开启：心魔为「逆澜」变（攻速 +30%、伤害 +10%）", wxm.length === 1 && wxm[0].trial_variant === "ni" && wxm[0].query_status("xz_wx_ni") > 0, wxm.length ? wxm[0].name : wxOut.slice(0, 80));
    wN = await wxKillWaves();
    check("逆澜三波连过：记 wx_ok_1000_ni 并再发一档奖励", wN >= 3 && me.query_temp("wx_ok_1000_ni") === 1 && me.query_temp("wudao_pt", 0) === ptW + 2, "waves=" + wN + " pt=" + me.query_temp("wudao_pt", 0));
    /* 噬心·吞 */
    wxOut = await cmd("wenxin shi 1000"); await sleep(80);
    wxm = (me.environment.items || []).filter(o => o.is_monster && o.init_trial);
    let sm = wxm[0];
    let drainOk = false;
    if (sm) {
        sm.hp = Math.round(sm.max_hp * 0.5);
        const hb = sm.hp;
        sm.on_attack_over(me, null, Math.round(sm.gj));
        drainOk = sm.hp > hb;
    }
    check("wenxin shi 1000 开启：心魔为「噬心」变（气血 +25%），命中夺血自补", wxm.length === 1 && sm.trial_variant === "shi" && sm.query_status("xz_wx_shi") > 0 && drainOk, wxm.length ? sm.name : wxOut.slice(0, 80));
    wN = await wxKillWaves();
    check("噬心三波连过：记 wx_ok_1000_shi，三变齐参透得第三档奖励（悟道点共 +3）",
        wN >= 3 && me.query_temp("wx_ok_1000_shi") === 1 && me.query_temp("wudao_pt", 0) === ptW + 3 &&
        (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === stoneW + 6, "waves=" + wN + " pt=" + me.query_temp("wudao_pt", 0));
    wxOut = await cmd("wenxin");
    check("wenxin 进度面板出现 1000 级三变全通标记 ✓✓✓", /1000:.*✓.*✓.*✓/.test(wxOut.replace(/<\w+>|<\/\w+>/g, "")), (wxOut.match(/1000:[^ ]*/) || [""])[0]);

    /* —— 赛季除墟令 —— */
    const STS = USERTASK.GET("season");
    check("v0.8 赛季除墟令任务已注册（id=season）", !!STS && WORLD.TASKS.some(t => t.id === "season"));
    for (const k of ["season_period", "season_fb", "season_cnt", "season_r1", "season_r2", "season_r3"]) me.remove_temp(k);
    STS.ensure(me);
    const sFb = me.query_temp("season_fb");
    const sArea = sFb && AREA.Get_FB(sFb);
    check("赛季除墟令入期：指派一处已解锁普通副本为墟眼，进度 0/6", !!sArea && !sArea.is_multi && me.query_temp("season_cnt", 0) === 0 && me.query_temp("season_period", 0) === STS.period(),
        "fb=" + sFb + " period=" + STS.label(STS.period()));
    let tkS = sendStr("tasks");
    check("任务栏出现「赛季除墟令」", /赛季除墟令/.test(tkS) && /本期墟眼/.test(tkS));
    const sOther = (STS.pool(me) || []).map(a => a.id).find(id => id !== sFb);
    STS.on_clear(me, sOther);
    check("非本期墟眼通关不记赛季进度", me.query_temp("season_cnt", 0) === 0, "other=" + sOther);
    await cmd("task season fin");
    check("进度未达时领取被拒", me.query_temp("season_r1", 0) === 0 && (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === stoneW + 6);
    const sPt0 = me.query_temp("wudao_pt", 0), sXj0 = (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count, sSt0 = (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count;
    me.set_temp("ex_jl", 0); me.set_temp("ad_jl", 0);
    const sWalk = await walkFB(sFb, 0);
    check("实打期眼副本一次 → fb_over 钩子记赛季进度 1/6", sWalk.ok && me.query_temp("season_cnt", 0) === 1, "cnt=" + me.query_temp("season_cnt", 0) + " walked=" + sWalk.killed);
    await cmd("task season fin");
    const sIdx = sArea.fb_index || 0;
    check("领一档（1 次）：玄晶 +" + (40 + sIdx * 25) + "、悟道石 +1，进度保留可继续累计",
        me.query_temp("season_r1", 0) === 1 && me.query_temp("season_r2", 0) === 0 &&
        (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count === sXj0 + (40 + sIdx * 25) &&
        (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === sSt0 + 1 && me.query_temp("season_cnt", 0) === 1,
        "xj " + sXj0 + "→" + (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count);
    /* 直接补记到 6 次，验证二/三档一次领齐 */
    me.set_temp("season_cnt", 6, STS.ttl());
    await cmd("task season fin");
    check("进度 6/6 一次领齐二、三档：悟道点 +1、悟道石共 +5（含一档）、三重标记全亮",
        me.query_temp("season_r2", 0) === 1 && me.query_temp("season_r3", 0) === 1 &&
        me.query_temp("wudao_pt", 0) === sPt0 + 1 && (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === sSt0 + 1 + 2 + 3 &&
        STS.query_state(me) === 3,
        "pt " + sPt0 + "→" + me.query_temp("wudao_pt", 0) + " state=" + STS.query_state(me));
    await cmd("task season fin");
    check("本期三档领尽后再次领取不再发奖", me.query_temp("wudao_pt", 0) === sPt0 + 1 && (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === sSt0 + 6);
    /* 换期：旧期号 → ensure 清零换新目标 */
    me.set_temp("season_period", STS.period() - 1, 5000);
    me.set_temp("season_cnt", 6, 5000);
    me.set_temp("season_r1", 1, 5000);
    STS.ensure(me);
    check("换期后进度与三档标记清零、重发新墟眼（周常可循环）",
        me.query_temp("season_period", 0) === STS.period() && me.query_temp("season_cnt", 0) === 0 &&
        me.query_temp("season_r1", 0) === 0 && me.query_temp("season_r2", 0) === 0 && me.query_temp("season_r3", 0) === 0 && !!me.query_temp("season_fb"),
        "period=" + me.query_temp("season_period", 0) + " cnt=" + me.query_temp("season_cnt", 0));
    /* 清理测试痕迹 */
    for (const k of ["season_period", "season_fb", "season_cnt", "season_r1", "season_r2", "season_r3"]) me.remove_temp(k);

    /* ---------- 18. v0.9 试道碑·五碑问道（横向，不增等级） ---------- */
    const SH = WORLD.SHIDAO;
    check("v0.9 试道碑名录载入：五碑各具碑名/道影/碑意", !!SH && SH.ORDER.length === 5 && SH.ORDER.every(id => !!SH.INFO[id] && !!SH.INFO[id].ghost && !!SH.INFO[id].rule));
    me.moveto("qingwu/kouxuantai"); await sleep(40);
    me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.fight_type = null;
    let sdOut = await cmd("shidao");
    check("shidao 查看：五碑名录与碑意俱在、进度 0/5",
        ["无锋碑", "流影碑", "不周碑", "长夜碑", "百兵碑"].every(n => sdOut.indexOf(n) >= 0) && /已留名 0\/5/.test(sdOut),
        (sdOut.match(/已留名[^<]*/) || [""])[0]);
    me.moveto("guanyun/dukou"); await sleep(30);
    sdOut = await cmd("shidao wufeng");
    const sdOffHall = /叩玄台/.test(sdOut) && me.environment.path === "guanyun/dukou";
    me.moveto("qingwu/kouxuantai"); await sleep(40); me.hp = me.max_hp; me.mp = me.max_mp;
    check("不在叩玄台时开碑被拒", sdOffHall);
    me.remove_temp("tupo_ok_300");
    sdOut = await cmd("shidao wufeng");
    me.set_temp("tupo_ok_300", 1);
    check("未过 300 级问心则碑影不肯照人", /300/.test(sdOut) && me.environment.path === "qingwu/kouxuantai" && !me.query_temp("sd_ok_wufeng", 0));

    const sdPt0 = me.query_temp("wudao_pt", 0);
    const sdSt0 = (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count;
    const sdXj0 = (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count;
    const sdXjEach = SH.reward(7000).xj;
    const sdOpen = async (id) => {
        await cmd("shidao " + id); await sleep(90);
        return (me.environment.items || []).filter(o => o.is_monster && o.trial_id === id)[0] || null;
    };
    const sdKill = async (m) => {
        me.hp = me.max_hp; me.mp = me.max_mp;
        m.hp = 0; try { m.die(me); } catch (e) { log("sd die err " + e.message); }
        await sleep(130);
    };

    /* 1) 无锋碑：藏锋→回锋追击→出鞘 */
    let s1 = await sdOpen("wufeng");
    let wfOK = !!s1 && s1.name === "道影·无锋客" && s1.trial_lv === 7000 && s1.query_status("xz_sd_cangfeng") > 0;
    let wfHuifeng = false, wfChuqiao = false;
    if (s1) {
        me.hp = me.max_hp;
        s1.wufeng_n = 0;
        s1.on_attack_over(me, {}, 1000);
        s1.on_attack_over(me, {}, 1000);
        const hpre = me.hp;
        s1.on_attack_over(me, {}, 1000);
        wfHuifeng = me.hp < hpre;
        me.hp = me.max_hp;
        s1.hp = Math.round(s1.max_hp * 0.45);
        s1.on_damage(me, 123);
        wfChuqiao = s1.query_status("xz_sd_chuqiao") > 0 && !s1.query_status("xz_sd_cangfeng");
    }
    check("无锋碑：道影·无锋客按 7000 级重塑，藏锋在身；每三击「回锋」追击；半血「出鞘」换势", wfOK && wfHuifeng && wfChuqiao,
        "ok=" + wfOK + " 回锋=" + wfHuifeng + " 出鞘=" + wfChuqiao);
    if (s1) await sdKill(s1);
    check("无锋碑首胜：碑上留名 + 悟道点+1 / 悟道石+3 / 玄晶+" + sdXjEach + "，送回叩玄台",
        me.query_temp("sd_ok_wufeng") === 1 && me.query_temp("wudao_pt", 0) === sdPt0 + 1 &&
        (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === sdSt0 + 3 &&
        (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count === sdXj0 + sdXjEach && me.environment.path === "qingwu/kouxuantai",
        "room=" + (me.environment && me.environment.path) + " pt=" + me.query_temp("wudao_pt", 0));

    /* 2) 流影碑：镜花高闪 + 闪避反击「借影」+ 影乱，6 秒冷却 */
    let s2 = await sdOpen("liuying");
    let lyOK = !!s2 && s2.name === "道影·踏影人" && s2.query_status("xz_sd_jinghua") > 0;
    let lyCounter = false, lyCd = false;
    if (s2) {
        me.hp = me.max_hp; s2.yingfan_at = 0;
        s2.on_dodged(me, {});
        const h1 = me.hp;
        lyCounter = h1 < me.max_hp && me.query_status("xz_sd_yingluan") > 0;
        s2.on_dodged(me, {});
        lyCd = me.hp === h1;
    }
    check("流影碑：道影·踏影人「镜花」在身；闪开一击触发「借影」反击并挂「影乱」，6 秒内不再连反", lyOK && lyCounter && lyCd,
        "ok=" + lyOK + " 借影=" + lyCounter + " 冷却=" + lyCd);
    if (s2) await sdKill(s2);
    check("流影碑首胜：碑上留名 + 奖励入账", me.query_temp("sd_ok_liuying") === 1 && me.query_temp("wudao_pt", 0) === sdPt0 + 2 && me.environment.path === "qingwu/kouxuantai");

    /* 3) 不周碑：负山 + 15% 反震 + 每五击「举碑」+ 碑压 */
    let s3 = await sdOpen("buzhou");
    let bzOK = !!s3 && s3.name === "道影·负碑客" && s3.query_status("xz_sd_fushan") > 0 && !!s3.query_temp("reflect") && Math.abs((s3.query_temp("reflect").pct || 0) - 0.15) < 1e-6;
    let bzSlam = false;
    if (s3) {
        me.hp = me.max_hp; s3.fushan_n = 0;
        for (let k = 0; k < 4; k++) s3.on_damage(me, 50);
        const hpre = me.hp;
        s3.on_damage(me, 50);
        bzSlam = me.hp < hpre && me.query_status("xz_sd_beiya") > 0;
    }
    check("不周碑：道影·负碑客「负山」+反震 15%；第 5 击「举碑」重砸并挂「碑压」", bzOK && bzSlam, "ok=" + bzOK + " 举碑=" + bzSlam);
    if (s3) await sdKill(s3);
    check("不周碑首胜：碑上留名 + 奖励入账", me.query_temp("sd_ok_buzhou") === 1 && me.query_temp("wudao_pt", 0) === sdPt0 + 3 && me.environment.path === "qingwu/kouxuantai");

    /* 4) 长夜碑：秉烛吸血 35% → 血残 40% 「烛尽」 */
    let s4 = await sdOpen("changye");
    let cyOK = !!s4 && s4.name === "道影·秉烛客" && s4.query_status("xz_sd_bingzhu") > 0;
    let cyDrain = false, cyJin = false;
    if (s4) {
        s4.hp = Math.round(s4.max_hp * 0.5);
        const hb4 = s4.hp;
        s4.on_attack_over(me, null, 1000);
        cyDrain = s4.hp - hb4 === Math.round(1000 * 0.35);
        s4.hp = Math.round(s4.max_hp * 0.35);
        s4.on_damage(me, 10);
        cyJin = s4.query_status("xz_sd_zhujin") > 0 && !s4.query_status("xz_sd_bingzhu");
    }
    check("长夜碑：道影·秉烛客「秉烛」吸血 35%；血残 40% 转入「烛尽」", cyOK && cyDrain && cyJin, "ok=" + cyOK + " 吸血=" + cyDrain + " 烛尽=" + cyJin);
    if (s4) await sdKill(s4);
    check("长夜碑首胜：碑上留名 + 奖励入账", me.query_temp("sd_ok_changye") === 1 && me.query_temp("wudao_pt", 0) === sdPt0 + 4 && me.environment.path === "qingwu/kouxuantai");

    /* 5) 百兵碑：四相轮转 */
    let s5 = await sdOpen("zhouliu");
    let zlOK = !!s5 && s5.name === "道影·周流客" && s5.query_status("xz_sd_xiang1") > 0;
    let zlPhase = false;
    if (s5) {
        s5.hp = Math.round(s5.max_hp * 0.7);
        s5.on_damage(me, 10);
        const p2 = s5.query_status("xz_sd_xiang2") > 0 && !s5.query_status("xz_sd_xiang1");
        s5.hp = Math.round(s5.max_hp * 0.2);
        s5.on_damage(me, 10);
        zlPhase = p2 && s5.query_status("xz_sd_xiang4") > 0 && s5.query_status("xz_sd_xiang3") === 0 && me.query_status("xz_sd_duoshi") > 0;
    }
    check("百兵碑：道影·周流客四相随失血轮转（剑→刀→枪→索），转相「夺势」", zlOK && zlPhase, "ok=" + zlOK + " 轮转=" + zlPhase);
    if (s5) await sdKill(s5);
    check("五碑齐胜：悟道点共 +5、悟道石共 +15、玄晶共 +" + (sdXjEach * 5) + "，得称号「五碑留痕」",
        me.query_temp("sd_ok_zhouliu") === 1 && me.query_temp("wudao_pt", 0) === sdPt0 + 5 &&
        (me.find_obj_bypath("st/wudaoshi") || { count: 0 }).count === sdSt0 + 15 &&
        (me.find_obj_bypath("st/xuanjing") || { count: 0 }).count === sdXj0 + sdXjEach * 5 &&
        me.query_title && me.query_title("shidao") === "五碑留痕" && SH.doneCount(me) === 5 &&
        me.environment.path === "qingwu/kouxuantai",
        "title=" + (me.query_title && me.query_title("shidao")) + " pt=" + me.query_temp("wudao_pt", 0));
    /* 重复开碑：可再战，不再发奖 */
    sdOut = await cmd("shidao wufeng"); await sleep(60);
    check("已留名的碑可再开（提示不再发赏格）", /已刻着你的名字/.test(sdOut) && me.environment.parent && me.environment.parent.id === "tupo");
    let s1b = (me.environment.items || []).filter(o => o.is_monster && o.trial_id === "wufeng")[0];
    if (s1b) await sdKill(s1b);
    check("重复开碑再胜不发奖、碑名不重复计", me.query_temp("wudao_pt", 0) === sdPt0 + 5 && SH.doneCount(me) === 5 && me.environment.path === "qingwu/kouxuantai",
        "pt=" + me.query_temp("wudao_pt", 0) + " done=" + SH.doneCount(me));
    sdOut = await cmd("shidao");
    check("shidao 进度更新为 5/5", /已留名 5\/5/.test(sdOut));

    /* ---------- 19. v1.0 连珠·招式相衔（横向，不增等级） ---------- */
    const LZ = WORLD.LIANZHU;
    const lzTier = { 1: 0, 2: 0, 3: 0 };
    const lzHubs = {};
    for (const c of LZ.COMBOS) {
        lzTier[c.tier]++;
        for (const k of [c.from, c.to]) {
            const sk = SKILL.get(k.split("/")[0]);
            if (sk && sk.can_enables) sk.can_enables.forEach(h => { lzHubs[h] = 1; });
        }
    }
    check("v1.0 连珠载入：22 组、三档 6/9/7、覆盖 11 武枢",
        LZ.COMBOS.length === 22 && lzTier[1] === 6 && lzTier[2] === 9 && lzTier[3] === 7 && Object.keys(lzHubs).length === 11,
        "tier=" + JSON.stringify(lzTier) + " hubs=" + Object.keys(lzHubs).length);
    check("每条连珠都有起手/续招/窗口/冷却/缘起/承接/文案",
        LZ.COMBOS.every(c => c.from && c.to && c.win > 0 && c.cd > 0 && c.why && c.eff && c.text && c.solo && typeof c.apply === "function"));

    for (const k of ["lz_prev", "lz_prev_at", "lz_zhu"]) me.remove_temp(k);
    for (const c of LZ.COMBOS) me.remove_temp("lz_ok_" + c.id);
    for (const n of [5, 10, 15, 22]) me.remove_temp("lz_mile_" + n);
    let lzOut = await cmd("lianzhu");
    check("lianzhu 查看：22 条俱列、进度 0/22、三档分段",
        /顺手/.test(lzOut) && /相生/.test(lzOut) && /通神/.test(lzOut) && /已串 0\/22/.test(lzOut) &&
        ["一气接剑", "缠腕崩岳", "归鞘凝息", "更漏叩关", "血月照胆", "列律劝学"].every(n => lzOut.indexOf(n) >= 0),
        (lzOut.match(/已串[^<]*/) || [""])[0]);
    lzOut = await cmd("lianzhu 3");
    check("lianzhu <序号> 详情：起手续招/窗口/缘起/承接俱在",
        /缠腕崩岳/.test(lzOut) && /缘起/.test(lzOut) && /承接/.test(lzOut) && /秒/.test(lzOut));

    /* 真机：进雾吞竹林，造一根打不死的枯竹桩，真用 perform 串两招 */
    me.state = null; me.hp = me.max_hp; me.mp = me.max_mp;
    await cmd("cr zhulin 0 0"); await sleep(180);
    const lzRoom = me.environment;
    let dummy = null;
    NPC.CREATE("npc/zhulin/zhuyeyao", lzRoom, function (o) {
        o.name = "枯竹桩"; o.max_hp = o.hp = 1e14; o.gj = 1; o.max_mp = o.mp = 1e9;
        o.prop = { gj: 1, fy: 0, mz: 0, ds: 0, zj: 0 };
        dummy = o;
    });
    await sleep(120);
    me.set_skill("dodge", 200); me.set_skill("huijin_bu", 200);
    me.set_skill("unarmed", 200); me.set_skill("youquan_shihun_zhua", 200);
    me.set_skill("parry", 200); me.set_skill("wanjuan_shubi", 200);
    me.set_skill("chunqiu_bixiao_zhang", 0);
    await cmd("enable dodge huijin_bu");
    await cmd("enable unarmed youquan_shihun_zhua");
    let lzFight = !!dummy && !!me.environment && !me.environment.no_fight;
    if (lzFight) { try { me.do_kill(dummy); } catch (e) { log("lz kill err " + e.message); } await sleep(120); lzFight = me.query_enemy() === dummy; }
    me.mp = 1e9; me.hp = me.max_hp;
    const lzP1 = await cmd("perform dodge.tahui");
    check("战斗中以 perform 起手（踏灰）", lzFight && me.query_temp("pfm/dodge/tahui") > 0,
        "fight=" + lzFight + " mp=" + me.mp + "/" + me.max_mp + " cd=" + me.query_temp("pfm/dodge/tahui", 0) + " lv=" + me.skills["huijin_bu"] + " en=" + (me.skills["dodge"] && me.skills["dodge"].enable_skill) + " out=" + JSON.stringify(lzP1).slice(0, 120));
    await sleep(700);
    me.mp = 1e9;
    const lzP2 = await cmd("perform dodge.yanghui"); await sleep(700);
    log("  · yanghui 回显：" + JSON.stringify(lzP2).slice(0, 120));
    const lzZhu0 = me.query_temp("lz_zhu", 0);
    const lzDummy0 = dummy ? dummy.hp : 0;
    me.mp = 1e9;
    await cmd("perform unarmed.shihun"); await sleep(300);
    check("影里藏毒：perform 连上两式即触发【灰里藏毒】（首串记入、目标中毒、连珠+1）",
        !!me.query_temp("lz_ok_huidu", 0) && !!dummy && dummy.query_status("lz_duyan_dot") > 0 &&
        dummy.query_status("lz_duyan") > 0 && me.query_temp("lz_zhu", 0) === lzZhu0 + 1 && dummy.hp <= lzDummy0,
        "ok=" + me.query_temp("lz_ok_huidu", 0) + " zhu=" + me.query_temp("lz_zhu", 0));

    /* 窗口：超过 win 就不该接上 */
    const firePair = (from, to, gap) => {
        me.set_temp("lz_prev", from); me.set_temp("lz_prev_at", Date.now() - gap);
        LZ.on_use(me, dummy, to.split("/")[0], to.split("/")[1], 200);
    };
    me.remove_temp("lz_ok_chanbeng"); me.remove_temp("lz_cd_chanbeng");
    firePair("fuling_suofa/chanwan", "bengyue_zhang/bengyue", 20000);
    check("超窗不接：20 秒后才出续招，缠腕崩岳不成立", !me.query_temp("lz_ok_chanbeng", 0));
    firePair("fuling_suofa/chanwan", "bengyue_zhang/bengyue", 800);
    check("窗内接上：0.8 秒后出续招，缠腕崩岳成立并给目标挂「缠腕未脱」",
        !!me.query_temp("lz_ok_chanbeng", 0) && !!dummy && dummy.query_status("lz_chanwan2") > 0);
    me.set_temp("lz_zhu", 0, 15000);
    firePair("fuling_suofa/chanwan", "bengyue_zhang/bengyue", 800);
    check("同一条连珠在冷却内不重复生", me.query_temp("lz_zhu", 0) === 0 && !!me.query_temp("lz_cd_chanbeng", 0));

    /* NPC 不串珠子 */
    if (dummy) {
        LZ.on_use(dummy, me, "huijin_bu", "yanghui", 200);
        check("连珠只对玩家生效（NPC 不留起手痕迹）", !dummy.query_temp("lz_prev", 0));
    }

    /* 连珠三叠：15 秒内串三珠 */
    me.remove_temp("lz_sanzhu");
    me.set_temp("lz_zhu", 0, 15000);
    LZ.COMBOS.slice(0, 3).forEach(c => {
        me.remove_temp("lz_cd_" + c.id);
        firePair(c.from, c.to, 500);
    });
    const zhuBuff = me.query_status("lz_sanzhu");
    check("三珠相衔引出【连珠三叠】（绝招威能+12%、攻击+6%）", zhuBuff > 0 || !!me.query_status("lz_sanzhu"), "zhu=" + me.query_temp("lz_zhu", 0));

    /* 22 组全串：逐条走 on_use 真路径，最后拿称号 */
    me.remove_temp("lz_sanzhu");
    for (const c of LZ.COMBOS) {
        me.remove_temp("lz_cd_" + c.id);
        if (dummy && dummy.hp <= 0) dummy.hp = dummy.max_hp = 1e14;
        firePair(c.from, c.to, 300);
    }
    check("22 组连珠逐条都能串成（承接 apply 无异常）", LZ.doneCount(me) === 22, "done=" + LZ.doneCount(me));
    check("二十二式齐备：称号「连珠成串」入名下", me.query_title && me.query_title("lianzhu") === "连珠成串",
        "title=" + (me.query_title && me.query_title("lianzhu")));
    lzOut = await cmd("lianzhu");
    check("图鉴进度与连珠印同步（22/22）", /已串 22\/22/.test(lzOut));
    me.mp = me.max_mp;
    const infoOut = await cmd("info");
    check("info 面板出现连珠一行", /连珠：已串 22/.test(infoOut), JSON.stringify(infoOut).slice(0, 160));

    /* ---------- 20. 全武学绝招实机冒烟：389 式逐招真跑一遍 ---------- */
    const pfmBad = [];
    let pfmRan = 0, pfmSkill = 0, pfmMinOne = 0;
    for (const sid of Object.keys(WORLD.SKILLS)) {
        const sk = WORLD.SKILLS[sid];
        if (!sk || !sk.pfm) continue;
        pfmSkill++;
        const hub = (sk.can_enables && sk.can_enables[0]) || "unarmed";
        let cnt = 0;
        for (const key of Object.keys(sk.pfm)) {
            const pf = sk.pfm[key];
            if (!pf) continue;
            cnt++; pfmRan++;
            me.max_mp = 1e9; me.mp = 1e9; me.hp = me.max_hp;
            me.release_time = 0; me.state = null;
            if (dummy) { dummy.max_hp = dummy.hp = 1e14; me.enemy = [dummy]; }
            try {
                if (typeof pf.use === "function") pf.use(me, dummy, 4000, hub);
                else if (pf.use) { /* 非函数形态，跳过 */ }
            } catch (e) {
                pfmBad.push(sid + "/" + key + ": " + e.message + " @" + String(e.stack || "").split("\n")[1]);
            }
        }
        if (cnt >= 2) pfmMinOne++;
    }
    log("  · 绝招冒烟：技能 " + pfmSkill + " 门 / 绝招 " + pfmRan + " 式，异常 " + pfmBad.length + " 处");
    if (pfmBad.length) log("    前若干：" + pfmBad.slice(0, 8).join(" | "));
    check("全武学绝招冒烟：152 门 / 411 式全部无异常抛出（含资源层扣取与持续伤害）",
        pfmSkill === 152 && pfmRan >= 400 && pfmBad.length === 0, "skill=" + pfmSkill + " pfm=" + pfmRan + " bad=" + pfmBad.length);
    check("每门武学至少两式（构筑深度：不是一招吃遍天）", pfmMinOne === 152, "达标 " + pfmMinOne + "/152");

/* ---------- 21. v1.1 器纹·器物之纹（横向，不增等级、不增武学、不增副本） ---------- */
    const QW = WORLD.QIWEN;
    {
        const QWcls = { feng: 0, shou: 0, qi: 0, ji: 0 };
        const qwIdS = new Set(), qwNmS = new Set(), qwEfS = new Set();
        for (const c of QW.LIST) { QWcls[c.cls]++; qwIdS.add(c.id); qwNmS.add(c.name); qwEfS.add(c.eff); }
        check("v1.1 器纹载入：18 道（锋6 守5 气3 机4），id / 纹名 / 效果原文两两不重",
            QW.LIST.length === 18 && QWcls.feng === 6 && QWcls.shou === 5 && QWcls.qi === 3 && QWcls.ji === 4 &&
            qwIdS.size === 18 && qwNmS.size === 18 && qwEfS.size === 18 &&
            QW.LIST.every(c => c.boss && c.fb && c.band && c.why.length >= 12 && c.eff.length >= 8),
            "n=" + QW.LIST.length + " cls=" + JSON.stringify(QWcls));

        let qwObjOK = 0;
        for (const c of QW.LIST) {
            try {
                const o = OBJ.CREATE("wen/" + c.id);
                if (o && o.qiwen === c.id && o.name === c.name + "纹" && o.transable && o.combined) qwObjOK++;
            } catch (e) { log("  · 纹样 " + c.id + " 实例化失败: " + e.message); }
        }
        check("18 片纹样都能实例化：纹名 = 纹名+「纹」、带 this.qiwen、可堆叠可交易", qwObjOK === 18, "ok=" + qwObjOK);

        /* qiwen / wudao 都是脱战指令（allow_fight=false）：先收刀验指令，随后再点木桩开打验机制 */
        try { me.end_fight(); } catch (e) { }
        me.fight_type = 0; me.enemy = []; me.state = null; me.release_time = 0;
        if (dummy) {
            dummy.fight_type = 0;
            if (dummy.attack_handler) { try { clearTimeout(dummy.attack_handler); } catch (e) { } dummy.attack_handler = null; }
        }

        /* 清干净，从 0 开始看 */
        for (const c of QW.LIST) me.remove_temp("qw_got_" + c.id);
        for (const n of [6, 12, 18]) me.remove_temp("qw_mile_" + n);
        let qwOut = await cmd("qiwen");
        check("qiwen 查看：四类分段（锋/守/气/机）、18 道俱列、进度 0/18",
            /〔锋〕/.test(qwOut) && /〔守〕/.test(qwOut) && /〔气〕/.test(qwOut) && /〔机〕/.test(qwOut) &&
            /已得 0\/18/.test(qwOut) && ["空阙", "定场", "追魂", "虚锋", "器成纹满"].every(n => qwOut.indexOf(n) >= 0),
            (qwOut.match(/已得[^<]*/) || [""])[0]);
        qwOut = await cmd("qiwen kongque");
        check("qiwen <纹名> 详情：来源首领/副本/等级带、缘起、应声俱在，未得时提示去处",
            /竹魅母/.test(qwOut) && /雾吞竹林/.test(qwOut) && /缘起/.test(qwOut) && /应声/.test(qwOut) && /尚未得手/.test(qwOut));

        /* —— 铭刻 / 洗去：真走指令 —— */
        const xjCnt = () => { const o = me.find_obj_bypath("st/xuanjing"); return o ? o.count : 0; };
        const wsCnt = () => { const o = me.find_obj_bypath("st/wudaoshi"); return o ? o.count : 0; };
        const qwOldWeapon = me.equipment ? me.equipment[EQUIP_TYPE.WEAPON] : null;
        me.add_obj("st/xuanjing", 5000);
        me.add_obj("wen/kongque", 1);
        me.add_obj("wen/huixiang", 1);
        const qwWeapon = OBJ.CREATE("eq/bailu/dao");
        me.add_obj(qwWeapon);
        const xj0 = xjCnt();
        qwOut = await cmd("qiwen ming 白露薄刀 空阙纹");
        check("器纹铭刻（qiwen ming）：纹样入器（temp.qiwen）、耗玄晶 " + QW.PRICE + "、纹样消失、图鉴记已得",
            QW.wensOn(qwWeapon) === "kongque" && xjCnt() === xj0 - QW.PRICE &&
            !me.find_obj_bypath("wen/kongque") && me.query_temp("qw_got_kongque", 0) === 1,
            "wen=" + QW.wensOn(qwWeapon) + " 耗=" + (xj0 - xjCnt()));
        const xj1 = xjCnt();
        qwOut = await cmd("qiwen ming 白露薄刀 空阙纹");
        check("同一道纹不许重复铭刻（不再扣玄晶）", xjCnt() === xj1 && /已经承着/.test(qwOut));
        qwOut = await cmd("qiwen ming 白露薄刀 回响纹");
        check("一件器物只承一道纹：纹位被占时拒绝叠纹、不扣玄晶",
            QW.wensOn(qwWeapon) === "kongque" && /先 qiwen xia/.test(qwOut) && xjCnt() === xj1);
        qwOut = await cmd("qiwen xia 白露薄刀");
        check("qiwen xia 洗去：纹位清空、耗玄晶 " + QW.WIPE + "、纹样不返",
            QW.wensOn(qwWeapon) === null && xjCnt() === xj1 - QW.WIPE && !me.find_obj_bypath("wen/kongque"),
            "xj=" + (xj1 - xjCnt()));
        qwOut = await cmd("qiwen ming 白露薄刀 回响纹");
        check("洗去后可改铭另一道纹（回响纹入器）", QW.wensOn(qwWeapon) === "huixiang", "wen=" + QW.wensOn(qwWeapon));

        /* 穿上：器纹读的是「当前穿在身上的装备」 */
        const qwInBag = QW.wens(me).indexOf("huixiang") < 0;
        let qwEqOK = false;
        try {
            if (!me.equipment) me.equipment = [];
            if (me.items.indexOf(qwWeapon) < 0) me.items.push(qwWeapon);
            me.equip(qwWeapon);
            qwEqOK = me.equipment[EQUIP_TYPE.WEAPON] === qwWeapon;
        } catch (e) { log("  · 器纹武器穿戴异常 " + e.message); }
        check("器纹只认穿在身上的：在包里不算，穿上即刻在身",
            qwInBag && qwEqOK && QW.wens(me).indexOf("huixiang") >= 0 && /已得 2\/18/.test(await cmd("qiwen")),
            "bag=" + qwInBag + " eq=" + qwEqOK + " wens=" + JSON.stringify(QW.wens(me)));
        const qwDesc = qwWeapon.get_desc(me);
        check("装备描述多一行「器纹·<名>：<效果>」", /器纹·回响/.test(qwDesc) && qwDesc.indexOf(QW.BY_ID.huixiang.eff) >= 0);
        const qwInfo = await cmd("info");
        check("info 面板出现器纹一行（已得 n/18 + 承纹）", /器纹：已得 2\/18/.test(qwInfo) && /承纹 回响/.test(qwInfo), (qwInfo.match(/器纹：[^（<]*/) || [""])[0]);
        const qwWd = await cmd("wudao");
        check("wudao 面板给出器纹指引", /器纹/.test(qwWd) && /qiwen/.test(qwWd));

        /* —— 逐道验机制（直接走 Q 的四个时机函数，确定性） —— */
        const wear = (id) => { if (!qwWeapon.temp) qwWeapon.temp = {}; if (id) qwWeapon.temp.qiwen = id; else delete qwWeapon.temp.qiwen; };
        const qwPar = (extra) => Object.assign({ target: dummy, gj: me.gj, mz: me.mz, _normal: true }, extra || {});
        const qwReset = () => {
            QW.on_begin_fight(me, dummy);
            if (dummy) {
                for (const sid of ["qw_jijia", "qw_zha", "qw_dingchang"]) { try { dummy.remove_status(sid, true); } catch (e) { } }
                dummy.max_hp = dummy.hp = 1e14; dummy.gj = 1; dummy.mz = 0; dummy.ds = 0; dummy.zj = 0; dummy.fy = 0;
            }
            me.state = null; me.release_time = 0;
        };
        /* 确保还在打木桩（第 20 段跑完绝招后局面可能已散） */
        me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.release_time = 0;
        if (!me.enemy) me.enemy = [];
        if (dummy) { dummy.max_hp = dummy.hp = 1e14; dummy.fight_type = dummy.fight_type || 2; if (me.enemy.indexOf(dummy) < 0) me.enemy.unshift(dummy); }
        if (!me.fight_type) { try { me.do_kill(dummy); } catch (e) { log("  · 器纹进战异常 " + e.message); } await sleep(160); }
        if (me.enemy.indexOf(dummy) < 0) me.enemy.unshift(dummy);
        me.hp = me.max_hp;

        /* 锋 6 道 */
        wear("kongque"); qwReset();
        QW.after_attack(me, dummy, qwPar({ is_dodge: true }), 0);
        let qp = qwPar(); QW.before_attack(me, qp);
        check("锋·空阙：普攻被闪避后，下一记普攻必中且 +25%",
            qp.no_dodge === true && Math.abs(qp.gj - me.gj * 1.25) < 1 && !me.query_temp("qw_kongque", 0),
            "gj=" + qp.gj + "/" + me.gj);

        wear("pozhao"); qwReset();
        QW.after_attack(me, dummy, qwPar({ is_parry: true }), 0);
        qp = qwPar(); QW.before_attack(me, qp);
        check("锋·破招：普攻被招架后，下一记普攻无视招架且 +15%",
            qp.no_parry === true && Math.abs(qp.gj - me.gj * 1.15) < 1 && !me.query_temp("qw_pozhao", 0));

        wear("shuangren"); qwReset(); me.hp = Math.round(me.max_hp * 0.8);
        const hpS0 = me.hp, hpWant = Math.max(1, Math.round(hpS0 * 0.02));
        qp = qwPar(); QW.before_attack(me, qp);
        const hpLoss = hpS0 - me.hp;
        check("锋·双刃：每记普攻自损当前气血 2%、该击 +14%",
            Math.abs(qp.gj - me.gj * 1.14) < 1 && hpLoss === hpWant && me.hp > 0, "损=" + hpLoss + "/" + hpWant);
        me.hp = Math.max(1, Math.round(me.max_hp * 0.05));
        const hpLow = me.hp;
        qp = qwPar(); QW.before_attack(me, qp);
        check("锋·双刃：气血不足 6% 时纹自敛（不自损、也不加伤）", me.hp === hpLow && qp.gj === me.gj);

        wear("xuji"); qwReset();
        for (let k = 0; k < 5; k++) QW.after_attack(me, dummy, qwPar({ iscirt: false }), 10);
        QW.after_attack(me, dummy, qwPar({ iscirt: false }), 10);
        const xuN = me.query_temp("qw_xu", 0);
        qp = qwPar(); QW.before_attack(me, qp);
        check("锋·蓄刃：未暴击叠层（至多 5 层），下一记暴击率 +7%×层数",
            xuN === 5 && Math.abs(qp.bj - (me.bj + 35)) < 1, "xu=" + xuN + " bj=" + qp.bj + " base=" + me.bj);
        QW.after_attack(me, dummy, qwPar({ iscirt: true }), 100);
        check("锋·蓄刃：一暴清零", !me.query_temp("qw_xu", 0));

        wear("xufeng"); qwReset();
        qp = qwPar(); QW.before_attack(me, qp);
        check("锋·虚锋：普攻穿透 30% 防御与减伤（走 diff_fy 通道，不加攻）", qp.diff_fy === 30 && qp.gj === me.gj);

        /* 守 5 道 */
        wear("jijia"); qwReset();
        const shBase = me.diff_sh_per;
        QW.on_damaged(me, dummy, 100); QW.on_damaged(me, dummy, 100); QW.on_damaged(me, dummy, 100);
        const jjN = me.query_status("qw_jijia"), jjSh = +(me.diff_sh_per - shBase).toFixed(2);
        QW.on_dodged(me, dummy, {});
        check("守·积甲：每受一击叠一层（3 层在身，减伤 +7.5%），闪避成功清空",
            jjN === 3 && jjSh === 7.5 && me.query_status("qw_jijia") === 0, "n=" + jjN + " sh+" + jjSh);

        wear(null); qwReset();
        const shBase2 = me.diff_sh_per;
        wear("dingchang"); QW.on_begin_fight(me, dummy);
        check("守·定场：开战即挂「定场」，减伤 +35%",
            me.query_status("qw_dingchang") === 1 && Math.abs((me.diff_sh_per - shBase2) - 35) < 0.01,
            "n=" + me.query_status("qw_dingchang") + " sh+" + (me.diff_sh_per - shBase2));

        wear("fanwan"); qwReset(); me.hp = me.max_hp;
        dummy.hp = dummy.max_hp = 1e14;
        const fwHp0 = dummy.hp;
        QW.on_parried(me, dummy, {});
        const fwHp1 = dummy.hp;
        QW.on_parried(me, dummy, {});
        check("守·反腕：招架成功立即反手一记（必中），2 秒冷却内不再连发",
            fwHp1 < fwHp0 && dummy.hp === fwHp1 && !!me.query_temp("qw_fanwan_cd", 0), "反手伤害=" + (fwHp0 - fwHp1));

        wear("huxin"); qwReset();
        me.hp = -10;
        QW.on_damaged(me, dummy, 50);
        const hxHp1 = me.hp, hxUsed = !!me.query_temp("qw_huxin_used", 0);
        me.hp = -10;
        QW.on_damaged(me, dummy, 50);
        check("守·护心：每场第一次致命伤留 1 血并回 15% 气血，回头再死就不护了",
            hxUsed && hxHp1 >= Math.round(me.max_hp * 0.15) && hxHp1 <= me.max_hp && me.hp <= 0,
            "回血后=" + hxHp1 + "/" + me.max_hp + " 第二死=" + me.hp);
        me.hp = me.max_hp;

        wear("xuezhai"); qwReset();
        dummy.hp = dummy.max_hp = 1e14;
        const xzHp0 = dummy.hp;
        for (let k = 0; k < 4; k++) QW.on_damaged(me, dummy, 40);
        const zh4 = dummy.query_status("qw_zha");
        QW.on_damaged(me, dummy, 40);
        check("守·血债：受击给对手记一层「债」（至 5 层），满 5 层引爆 1.0×攻真伤并清层",
            zh4 === 4 && dummy.query_status("qw_zha") === 0 && dummy.hp < xzHp0, "4层=" + zh4 + " 引爆伤害=" + (xzHp0 - dummy.hp));

        /* 气 3 道 */
        wear("huiqi"); qwReset();
        me.mp = 0;
        QW.on_dodged(me, dummy, {});
        const mpHq = me.mp, mpHqWant = Math.min(me.max_mp, Math.round(me.max_mp * 0.04));
        check("气·回气：闪避成功回复 4% 内力", mpHq === mpHqWant && mpHq >= 1, "mp=" + mpHq + "/" + me.max_mp);

        wear("yinlei"); qwReset();
        me.mp = 0;
        QW.after_attack(me, dummy, qwPar({ iscirt: true }), 500);
        const mpYl = me.mp, mpYlWant = Math.min(me.max_mp, Math.round(me.max_mp * 0.03));
        check("气·饮雷：普攻暴击回复 3% 内力", mpYl === mpYlWant && mpYl >= 1, "mp=" + mpYl);
        me.mp = me.max_mp;

        wear("guiyuan"); qwReset();
        me.hp = Math.round(me.max_hp * 0.3);
        const hpGy0 = me.hp;
        QW.on_kill(me, dummy);
        const hpGyD = me.hp - hpGy0, hpGyWant = Math.round(me.max_hp * 0.08);
        check("气·归元：击杀敌人回复 8% 气血", hpGyD >= hpGyWant - 1 && me.hp <= me.max_hp, "回=" + hpGyD + "/≥" + hpGyWant);
        me.hp = me.max_hp;

        /* 机 4 道 */
        wear("huixiang"); qwReset();
        QW.on_dodged(me, dummy, {});
        qp = qwPar(); QW.before_attack(me, qp);
        check("机·回响：闪避成功后，下一记普攻必定暴击（cirt 判定为真且用掉）",
            typeof qp.cirt === "function" && qp.cirt() === true && !me.query_temp("qw_huixiang", 0));

        wear("manxue"); qwReset();
        dummy.hp = dummy.max_hp = 1e14;
        qp = qwPar(); QW.before_attack(me, qp);
        const mxHi = Math.abs(qp.gj - me.gj * 1.18) < 1;
        dummy.hp = Math.round(dummy.max_hp * 0.5);
        qp = qwPar(); QW.before_attack(me, qp);
        check("机·满盈：目标气血 ≥85% 时普攻 +18%，半血以下不生效", mxHi && qp.gj === me.gj);
        dummy.hp = dummy.max_hp;

        /* 追魂：要有一个「场上的另一名敌人」 */
        let qwD2 = null;
        NPC.CREATE("npc/zhulin/zhuyeyao", me.environment, function (o) {
            o.name = "旁桩"; o.max_hp = o.hp = 5e13; o.gj = 1; o.mz = 0; o.ds = 0; o.zj = 0; o.fy = 0;
            qwD2 = o;
        });
        await sleep(110);
        wear("zhuihun"); qwReset();
        let zhHurt = 0;
        if (qwD2) {
            qwD2.fight_type = 2;
            if (me.enemy.indexOf(qwD2) < 0) me.enemy.push(qwD2);
            const d2hp0 = qwD2.hp;
            QW.on_kill(me, dummy);
            zhHurt = d2hp0 - qwD2.hp;
        }
        check("机·追魂：击杀后立即追打场上另一名敌人一记 0.8×攻（必中，且追完不卡原地）",
            !!qwD2 && zhHurt > 0 && !me.query_temp("qw_zhuihun_busy", 0), "追伤=" + zhHurt);
        if (qwD2) {
            qwD2.hp = 0;
            try { qwD2.die(me); } catch (e) { }
            me.enemy = me.enemy.filter(e => e !== qwD2);
        }

        wear("dingyin"); qwReset();
        qp = qwPar(); QW.before_attack(me, qp);
        const dy1 = qp.no_dodge === true && typeof qp.cirt === "function" && qp.cirt() === true && !!me.query_temp("qw_dingyin_used", 0);
        qp = qwPar(); QW.before_attack(me, qp);
        check("机·定音：每场第一记普攻必中必暴；第二记归于寻常（一锤定音，只此一锤）",
            dy1 && !qp.no_dodge && qp.cirt === undefined);

        /* —— 引擎接线：真走 do_attack / auto_attack，看钩子是不是真的挂在原型上 —— */
        wear("dingyin"); qwReset(); me.hp = me.max_hp; me.mp = me.max_mp;
        dummy.max_hp = dummy.hp = 1e14; dummy.zj = 0; dummy.ds = 0;
        const _qwOrigDo = CHARACTER.prototype.do_attack;
        let qwCap = null;
        CHARACTER.prototype.do_attack = function (par) {
            const r = _qwOrigDo.call(this, par);
            if (this === me && par && par._normal) qwCap = par;
            return r;
        };
        let qwHitErr = null;
        try { me.do_attack({ target: dummy, gj: me.gj, mz: me.mz, _normal: true }); } catch (e) { qwHitErr = e.message; }
        CHARACTER.prototype.do_attack = _qwOrigDo;
        check("引擎接线：真 do_attack 的平砍过 before_attack（定音首击必暴）与 after_attack（记已用）",
            !qwHitErr && !!qwCap && qwCap.iscirt === true && me.query_temp("qw_dingyin_used", 0) === 1,
            "err=" + qwHitErr + " cirt=" + (qwCap && qwCap.iscirt));

        wear("dingyin"); qwReset(); me.hp = me.max_hp;
        dummy.max_hp = dummy.hp = 1e14; dummy.zj = 0; dummy.ds = 0;
        try { me.do_attack({ target: dummy, gj: me.gj, mz: me.mz }); } catch (e) { }
        check("器纹只应平砍：不带 _normal 的出手（绝招追加段 / C.hit 等）不触发器纹",
            !me.query_temp("qw_dingyin_used", 0));

        wear("dingyin"); qwReset(); me.hp = me.max_hp;
        dummy.max_hp = dummy.hp = 1e14; dummy.zj = 0; dummy.ds = 0;
        const qwOldAuto = me.auto_pfm;
        let qwAutoErr = null;
        try {
            me.auto_pfm = false;
            if (me.attack_handler) { try { clearTimeout(me.attack_handler); } catch (e) { } me.attack_handler = null; }
            me.auto_attack();
            await sleep(120);
            if (me.attack_handler) { try { clearTimeout(me.attack_handler); } catch (e) { } me.attack_handler = null; }
        } catch (e) { qwAutoErr = e.message; }
        me.auto_pfm = qwOldAuto;
        check("auto_attack 的平砍确带 _normal：真跑一轮自动战斗即点亮定音首击",
            !qwAutoErr && me.query_temp("qw_dingyin_used", 0) === 1,
            "err=" + qwAutoErr + " used=" + me.query_temp("qw_dingyin_used", 0));

        /* —— 里程碑 6 / 12 / 18 —— */
        wear(null); qwReset(); me.hp = me.max_hp;
        for (const c of QW.LIST) me.remove_temp("qw_got_" + c.id);
        for (const n of [6, 12, 18]) me.remove_temp("qw_mile_" + n);
        const pt0 = me.query_temp("wudao_pt", 0), xjM0 = xjCnt(), wsM0 = wsCnt();
        for (let k = 0; k < 6; k++) me.set_temp("qw_got_" + QW.LIST[k].id, 1);
        QW.milestone(me);
        const m6ok = me.query_temp("qw_mile_6", 0) === 1 && xjCnt() === xjM0 + 300 && wsCnt() === wsM0 + 2;
        for (let k = 6; k < 12; k++) me.set_temp("qw_got_" + QW.LIST[k].id, 1);
        QW.milestone(me);
        const m12ok = me.query_temp("qw_mile_12", 0) === 1 && me.query_temp("wudao_pt", 0) === pt0 + 1 && wsCnt() === wsM0 + 5;
        for (let k = 12; k < 18; k++) me.set_temp("qw_got_" + QW.LIST[k].id, 1);
        QW.milestone(me);
        const m18ok = me.query_temp("qw_mile_18", 0) === 1 && me.query_temp("wudao_pt", 0) === pt0 + 3 && xjCnt() === xjM0 + 2700 &&
            me.query_title && me.query_title("qiwen") === "器成纹满";
        const xjM1 = xjCnt(), pt1 = me.query_temp("wudao_pt", 0);
        QW.milestone(me);
        check("器纹里程碑：6 道（悟道石+2 玄晶+300）/ 12 道（悟道点+1 悟道石+3）/ 18 道（悟道点+2 玄晶+2400 称号「器成纹满」），不重发",
            m6ok && m12ok && m18ok && xjCnt() === xjM1 && me.query_temp("wudao_pt", 0) === pt1,
            "6=" + m6ok + " 12=" + m12ok + " 18=" + m18ok + " title=" + (me.query_title && me.query_title("qiwen")));
        try { me.end_fight(); } catch (e) { }
        me.fight_type = 0; me.enemy = [];
        qwOut = await cmd("qiwen");
        check("图鉴进度与已得一齐（18/18）", /已得 18\/18/.test(qwOut), (qwOut.match(/已得[^<]*/) || [""])[0]);

        /* 收尾：拆纹、还旧兵、清临时态 */
        wear(null); qwReset();
        try {
            if (qwOldWeapon) { if (me.items.indexOf(qwOldWeapon) < 0) me.items.push(qwOldWeapon); me.equip(qwOldWeapon); }
            if (me.items.indexOf(qwWeapon) >= 0) me.items.splice(me.items.indexOf(qwWeapon), 1);
            if (me.recount) me.recount();
        } catch (e) { log("  · 器纹收尾异常 " + e.message); }
        me.hp = me.max_hp; me.mp = me.max_mp;
    }
    /* ---------- 22. v1.2 香火·师门供奉与「法旨」（横向：选定势力 → 独占长线；不增等级、不增武学、不增副本） ---------- */
    const XH = WORLD.XIANGHUO;
    {
        /* —— 22.1 载入结构与素材实例化 —— */
        const fids = ["TAIWEI", "XUANQIU", "CHIWU", "YOUQUAN"];
        const tset = new Set(), gp = new Set(), gn = new Set(), fo = new Set(), zn = new Set();
        let gxOK = true, gcnt = 0, fcnt = 0, zcnt = 0;
        for (const id of fids) {
            const f = XH.FAM[id];
            if (!f) { gxOK = false; continue; }
            if (!f.titles || f.titles.length !== 5 || !f.words || f.words.length !== 5) gxOK = false;
            for (const t of (f.titles || [])) tset.add(t);
            for (const g of f.gong) { gcnt++; gp.add(g.path); gn.add(g.name); }
            if (f.gong.map(g => g.xh).join(",") !== "5,12,20") gxOK = false;
            for (const x of f.foes) { fcnt++; fo.add(x.path); }
            zn.add(f.zhiName); zcnt++;
            if (typeof f.zhiDesc !== "function" || typeof f.zhi !== "function") gxOK = false;
            if (!f.zhiWhy || f.zhiWhy.length < 40) gxOK = false;
        }
        check("v1.2 香火载入：4 家 × (5 阶名 / 5 场景句 / 3 贡物 / 2 宿敌 / 1 法旨)，20 阶名 / 12 贡物 / 8 宿敌 / 4 法旨名两两不重",
            XH.TIERS.join(",") === "60,240,600,1400,2800" && XH.ZHI_PER_DAY === 3 && XH.GONG_CAP === 60 && XH.FOE_TIMES === 2 && XH.FOE_ADD === 30 &&
            gxOK && tset.size === 20 && gp.size === 12 && gn.size === 12 && fo.size === 8 && zn.size === 4 && gcnt === 12 && fcnt === 8 && zcnt === 4,
            "titles=" + tset.size + " gong=" + gp.size + " foes=" + fo.size + " zhi=" + zn.size);

        let gObjOK = 0, gNameOK = 0, foeOK = 0;
        for (const id of fids) {
            const f = XH.FAM[id];
            for (const g of f.gong) {
                try {
                    const o = OBJ.CREATE(g.path);
                    if (o) { gObjOK++; if (o.name === g.name && o.combined) gNameOK++; }
                } catch (e) { log("  · 贡物 " + g.path + " 实例化失败: " + e.message); }
            }
            for (const x of f.foes) {
                try {
                    const t = NPC.GET(x.path);
                    if (t && t.path === x.path && t.name === x.name) foeOK++;
                    else log("  · 宿敌模板不符 " + x.path + " path=" + (t && t.path) + " name=" + (t && t.name));
                } catch (e) { log("  · 宿敌 " + x.path + " 取模板失败: " + e.message); }
            }
        }
        check("12 样贡物都是真材料（实例化后名 / 可堆叠对得上），8 位宿敌都是真 NPC 模板（path / 名对得上）",
            gObjOK === 12 && gNameOK === 12 && foeOK === 8, "gong=" + gNameOK + "/12 foe=" + foeOK + "/8");

        /* 清干净，从 0 开始：先脱战，再验指令 */
        try { me.end_fight(); } catch (e) { }
        me.fight_type = 0; me.enemy = []; me.state = null; me.release_time = 0;
        if (me.attack_handler) { try { clearTimeout(me.attack_handler); } catch (e) { } me.attack_handler = null; }
        if (dummy) {
            dummy.fight_type = 0;
            if (dummy.attack_handler) { try { clearTimeout(dummy.attack_handler); } catch (e) { } dummy.attack_handler = null; }
        }
        if (!me.family || me.family.id !== "TAIWEI") me.family = FAMILIES.TAIWEI;
        for (const k of ["xh", "xh_tier", "xh_bai", "xh_gong_day", "xh_foe_day", "xh_zhi_day", "xh_zhi_cd"]) me.remove_temp(k);
        const cntOf = (p) => { const o = me.find_obj_bypath(p); return o ? o.count : 0; };
        const wsC = () => cntOf("st/wudaoshi"), xjC = () => cntOf("st/xuanjing");
        const ptC = () => me.query_temp("wudao_pt", 0) || 0;

        /* —— 22.2 未入山门：能看到四家法旨，但朝拜 / 法旨都不成 —— */
        const famSave = me.family;
        me.family = FAMILIES.NONE;
        let xhOut = await cmd("xianghuo");
        const xhNoneBai = await cmd("xianghuo bai");
        const xhNoneZhi = await cmd("xianghuo zhi");
        check("未拜师时 xianghuo 给四家指引（四家法旨名俱列），朝拜 / 法旨皆拒，香火不动",
            /尚未拜入山门/.test(xhOut) && ["一剑霜寒", "格物", "炉火纯青", "万蛊回魂"].every(n => xhOut.indexOf(n) >= 0) &&
            xhNoneBai.indexOf("尚未拜入山门") >= 0 && xhNoneZhi.indexOf("尚未拜入山门") >= 0 && XH.xh(me) === 0);
        me.family = famSave;

        /* —— 22.3 面板（0 香火、门外） —— */
        xhOut = await cmd("xianghuo");
        check("xianghuo 面板：太微观 · 门外 · 下一阶 60 · 今日四项归零 · 三样贡物（出处俱在）· 两位宿敌 · 法旨未入阶 · 赏格表",
            /香火·太微观/.test(xhOut) && /位阶 门外/.test(xhOut) && /需 60，尚缺 60/.test(xhOut) &&
            /朝拜 未添/.test(xhOut) && /贡物 0\/60/.test(xhOut) && /除恶 0\/2/.test(xhOut) && /法旨 0\/3 次/.test(xhOut) &&
            ["残剑魂晶", "墟核", "虚潮晶", "玉京剑冢（520–680）", "无面朝臣·阙", "槎主·漂", "法旨「一剑霜寒」", "尚未入阶", "升阶赏格"].every(s => xhOut.indexOf(s) >= 0),
            (xhOut.match(/香火 \d+[^<]*/) || [""])[0].slice(0, 60));

        /* —— 22.4 朝拜 —— */
        xhOut = await cmd("xianghuo bai");
        const xhBai2 = await cmd("xianghuo bai");
        check("xianghuo bai 朝拜：每日一次 +8；当日再拜被拒且不再加",
            XH.xh(me) === 8 && /香火 \+8/.test(xhOut) && xhBai2.indexOf("已经添过") >= 0 && XH.xh(me) === 8,
            "xh=" + XH.xh(me));

        /* —— 22.5 贡物：认物 / 扣物 / 折算 / 每日上限 60 / 升阶 —— */
        xhOut = await cmd("xianghuo gong 残剑魂晶");
        check("贡物：身上没有时不收（提示不够、香火不动）", /不够/.test(xhOut) && XH.xh(me) === 8 && !me.query_temp("xh_gong_day", 0));
        me.add_obj("res/canjian_hunjing", 3);
        xhOut = await cmd("xianghuo gong 残剑魂晶 2");
        check("xianghuo gong <物> 2：+10 香火（5×2），扣 2 件、当日贡物计 10，献词随物而出",
            XH.xh(me) === 18 && cntOf("res/canjian_hunjing") === 1 && me.query_temp("xh_gong_day", 0) === 10 && /玉京剑冢里断了的剑/.test(xhOut),
            "xh=" + XH.xh(me) + " have=" + cntOf("res/canjian_hunjing") + " day=" + me.query_temp("xh_gong_day", 0));
        const beforeX = XH.xh(me);
        xhOut = await cmd("xianghuo gong 无字石");
        check("外门贡物不收：玄丘的「无字石」供到太微观被拒（各家只认自家三样）", /不收/.test(xhOut) && XH.xh(me) === beforeX);

        me.add_obj("res/xuchao_jing", 3);
        xhOut = await cmd("xianghuo gong 虚潮晶 3");
        check("贡物每日上限 60：剩 50 额度只容得下 2 件虚潮晶（+40），余下 1 件不扣",
            XH.xh(me) === 58 && cntOf("res/xuchao_jing") === 1 && me.query_temp("xh_gong_day", 0) === 50 && /只容得下 2 件/.test(xhOut),
            "xh=" + XH.xh(me) + " day=" + me.query_temp("xh_gong_day", 0) + " have=" + cntOf("res/xuchao_jing"));
        xhOut = await cmd("xianghuo gong 虚潮晶 1");
        check("剩 10 额度装不下 1 件虚潮晶（20）：拒绝且不扣物、香火不动",
            /已计不进去/.test(xhOut) && XH.xh(me) === 58 && cntOf("res/xuchao_jing") === 1);

        const wsA = wsC(), xjA = xjC(), ptA = ptC();
        xhOut = await cmd("xianghuo gong 残剑魂晶");
        check("香火过 60 即升一阶「添香道童」：发悟道石 +2、玄晶 +200（悟道点不动），升阶场景句出现，xh_tier=1",
            XH.xh(me) === 63 && me.query_temp("xh_tier", 0) === 1 && wsC() === wsA + 2 && xjC() === xjA + 200 && ptC() === ptA &&
            /香火升阶：1阶·添香道童/.test(xhOut) && /蒲团/.test(xhOut),
            "xh=" + XH.xh(me) + " tier=" + me.query_temp("xh_tier", 0) + " ws+" + (wsC() - wsA) + " xj+" + (xjC() - xjA));
        me.add_obj("res/canjian_hunjing", 2);
        await cmd("xianghuo gong 残剑魂晶");
        const gDayFull = me.query_temp("xh_gong_day", 0);
        xhOut = await cmd("xianghuo gong 残剑魂晶");
        check("贡物计到 60 整即止：当日第 5 件初档 +5 恰好补满，再来一件「已计满」被拒（不扣物）",
            gDayFull === 60 && XH.xh(me) === 68 && /已计满/.test(xhOut) && cntOf("res/canjian_hunjing") === 1,
            "day=" + gDayFull + " xh=" + XH.xh(me) + " have=" + cntOf("res/canjian_hunjing"));
        if (cntOf("res/canjian_hunjing") > 0) me.remove_obj(me.find_obj_bypath("res/canjian_hunjing"), cntOf("res/canjian_hunjing"));
        if (cntOf("res/xuchao_jing") > 0) me.remove_obj(me.find_obj_bypath("res/xuchao_jing"), cntOf("res/xuchao_jing"));

        xhOut = await cmd("xianghuo");
        check("升阶后面板：位阶 1阶·添香道童、法旨 1 阶之效（1.35 倍攻 · 暴击 +9%）、下一阶（执香弟子）预览 1.60 倍 · +12%、贡物 60/60、朝拜 已添",
            /1阶·添香道童/.test(xhOut) && /1\.35 倍攻/.test(xhOut) && /暴击率 \+9%/.test(xhOut) && /1\.60 倍攻/.test(xhOut) &&
            /暴击率 \+12%/.test(xhOut) && /贡物 60\/60/.test(xhOut) && /朝拜 已添/.test(xhOut));

        /* —— 22.6 法旨（太微观·一剑霜寒）：脱战不宣 → 战中可宣 → 余音 → 每日三次 —— */
        xhOut = await cmd("xianghuo zhi");
        check("法旨只能在战斗中宣：脱战 zhi 被拒，不扣次数", /只在战斗中宣/.test(xhOut) && !me.query_temp("xh_zhi_day", 0));

        me.hp = me.max_hp; me.mp = me.max_mp; me.state = null; me.release_time = 0;
        if (!me.enemy) me.enemy = [];
        dummy.max_hp = dummy.hp = 1e14; dummy.gj = 1; dummy.mz = 0; dummy.ds = 0; dummy.zj = 0; dummy.fy = 0;
        dummy.fight_type = dummy.fight_type || 2;
        /* 清掉前几段留在木桩 / 自己身上的 buff 与残余 DoT，免得旧伤在 3.3 秒的等待里混进来 */
        try { dummy.clear_status(); } catch (e) { }
        try { me.clear_status(); } catch (e) { }
        if (me.enemy.indexOf(dummy) < 0) me.enemy.unshift(dummy);
        if (!me.fight_type) { try { me.do_kill(dummy); } catch (e) { log("  · 香火进战异常 " + e.message); } await sleep(160); }
        if (me.enemy.indexOf(dummy) < 0) me.enemy.unshift(dummy);
        me.hp = me.max_hp; me.auto_pfm = false;
        if (me.attack_handler) { try { clearTimeout(me.attack_handler); } catch (e) { } me.attack_handler = null; }

        const xhInF0 = XH.xh(me);
        const xhBaiF = await cmd("xianghuo bai");
        const xhGongF = await cmd("xianghuo gong 残剑魂晶");
        check("战斗中只许宣法旨：朝拜 / 贡物 战中皆拒，香火不动",
            /战斗中添不了香/.test(xhBaiF) && /战斗中添不了香/.test(xhGongF) && XH.xh(me) === xhInF0);

        const bjP0 = me.query_prop("bj_per");
        const dHp0 = dummy.hp;
        xhOut = await cmd("xianghuo zhi");
        if (me.attack_handler) { try { clearTimeout(me.attack_handler); } catch (e) { } me.attack_handler = null; }
        const dmgZ1 = dHp0 - dummy.hp;
        check("太微观·一剑霜寒（1 阶）：必中必暴一剑（0.8 部位系数 × 1.5 暴击，实伤 ≥ 1.3×攻）、未夺命得「剑心」（暴击 +9%）、今日法旨 1/3",
            dmgZ1 >= Math.round(me.gj * 1.3) && me.query_status("xh_jianxin") > 0 &&
            Math.abs((me.query_prop("bj_per") - bjP0) - 9) < 0.01 && me.query_temp("xh_zhi_day", 0) === 1,
            "dmg=" + dmgZ1 + " gj=" + Math.round(me.gj) + " bj+" + (me.query_prop("bj_per") - bjP0) + " day=" + me.query_temp("xh_zhi_day", 0));

        const dHp1 = dummy.hp;
        xhOut = await cmd("xianghuo zhi");
        check("法旨余音 2.5 秒：连宣第二发被拒（不扣次数、不出伤害）",
            /余音/.test(xhOut) && dummy.hp === dHp1 && me.query_temp("xh_zhi_day", 0) === 1,
            "day=" + me.query_temp("xh_zhi_day", 0));
        me.remove_temp("xh_zhi_cd");
        await cmd("xianghuo zhi"); if (me.attack_handler) { clearTimeout(me.attack_handler); me.attack_handler = null; }
        me.remove_temp("xh_zhi_cd");
        await cmd("xianghuo zhi"); if (me.attack_handler) { clearTimeout(me.attack_handler); me.attack_handler = null; }
        const dHp2 = dummy.hp;
        xhOut = await cmd("xianghuo zhi");
        check("每日三宣为限：第 3 发后当日第 4 发被拒（不扣、不出伤害）",
            me.query_temp("xh_zhi_day", 0) === 3 && /已宣满 3 次/.test(xhOut) && dummy.hp === dHp2,
            "day=" + me.query_temp("xh_zhi_day", 0));
        me.remove_status("xh_jianxin", true);
        check("剑心是 6 秒短 buff：散后暴击率回到原值（不常驻）",
            Math.abs(me.query_prop("bj_per") - bjP0) < 0.01 && !me.query_status("xh_jianxin"),
            "bj_per=" + me.query_prop("bj_per") + "/" + bjP0);

        /* —— 22.7 其余三家法旨：机制各异 —— */
        me.remove_temp("xh_zhi_day"); me.remove_temp("xh_zhi_cd");
        me.family = FAMILIES.XUANQIU; me.set_temp("xh", 600);
        const shP0 = me.query_prop("diff_sh_per"), zjP0 = me.query_prop("zj_per");
        me.mp = 0;
        xhOut = await cmd("xianghuo zhi");
        if (me.attack_handler) { clearTimeout(me.attack_handler); me.attack_handler = null; }
        const shD = me.query_prop("diff_sh_per") - shP0, zjD = me.query_prop("zj_per") - zjP0;
        const mpD = me.mp, mpWant = Math.round(me.max_mp * 19 / 100);
        check("玄丘·格物（3 阶）：16 秒内减伤 +21%、招架 +15%，并立回内力 19%（不减敌、不加伤）",
            me.query_status("xh_gewu") > 0 && Math.abs(shD - 21) < 0.01 && Math.abs(zjD - 15) < 0.01 && Math.abs(mpD - mpWant) <= 2,
            "sh+" + shD + " zj+" + zjD + " mp=" + mpD + "/" + mpWant);
        me.remove_status("xh_gewu", true);
        check("格物散 buff 后减伤 / 招架回原值", Math.abs(me.query_prop("diff_sh_per") - shP0) < 0.01 && Math.abs(me.query_prop("zj_per") - zjP0) < 0.01);

        me.remove_temp("xh_zhi_day"); me.remove_temp("xh_zhi_cd");
        me.family = FAMILIES.CHIWU; me.set_temp("xh", 2800);
        const gjP0 = me.query_prop("gj_per"), sdP0 = me.query_prop("gjsd_per");
        const gjAbs0 = me.gj, gjsdAbs0 = me.gjsd;
        xhOut = await cmd("xianghuo zhi");
        if (me.attack_handler) { clearTimeout(me.attack_handler); me.attack_handler = null; }
        const gjD = me.query_prop("gj_per") - gjP0, sdD = me.query_prop("gjsd_per") - sdP0;
        check("赤梧·炉火纯青（5 阶）：18 秒内攻击 +30%（gj 实涨）、攻速 +16%（gjsd 实降）",
            me.query_status("xh_luhuo") > 0 && Math.abs(gjD - 30) < 0.01 && Math.abs(sdD - 16) < 0.01 && me.gj > gjAbs0 && me.gjsd <= gjsdAbs0,
            "gj+" + gjD + "% gjsd+" + sdD + "% gj " + gjAbs0 + "→" + me.gj + " gjsd " + gjsdAbs0 + "→" + me.gjsd);
        me.remove_status("xh_luhuo", true);

        me.remove_temp("xh_zhi_day"); me.remove_temp("xh_zhi_cd");
        me.family = FAMILIES.YOUQUAN; me.set_temp("xh", 300);
        dummy.gj = 0; dummy.max_hp = dummy.hp = 1e14;
        try { dummy.clear_status(); } catch (e) { }
        me.hp = Math.round(me.max_hp * 0.5);
        const hpY0 = me.hp, dHpY0 = dummy.hp, perY = Math.round(me.gj * 0.4);
        xhOut = await cmd("xianghuo zhi");
        if (me.attack_handler) { clearTimeout(me.attack_handler); me.attack_handler = null; }
        const guN = dummy.query_status("xh_wangu");
        await sleep(3300);
        const dmgY = dHpY0 - dummy.hp, healY = me.hp - hpY0, healWant = Math.round(me.max_hp * 0.02);
        check("幽泉·万蛊回魂（2 阶）：给对手种蛊（4 跳），3 秒后首跳真伤 = 0.4×攻，同跳为自己回 ≥2% 气血",
            guN > 0 && dmgY >= perY - 1 && dmgY <= perY + 1 && healY >= healWant - 2 && me.hp <= me.max_hp,
            "gu=" + guN + " dmg=" + dmgY + "/" + perY + " heal=" + healY + "/" + healWant);
        try { dummy.remove_status("xh_wangu", true); } catch (e) { }
        me.hp = me.max_hp;
        dummy.gj = 1;

        /* —— 22.8 顶阶：一路升到 5 阶（补发中间各阶赏格）+ 顶阶称号 + 顶阶面板 —— */
        me.family = FAMILIES.TAIWEI;
        const wsB = wsC(), xjB = xjC(), ptB = ptC();
        me.set_temp("xh", 2800);
        XH.checkup(me);
        const t5ok = me.query_temp("xh_tier", 0) === 5 && wsC() === wsB + 5 && xjC() === xjB + 2800 && ptC() === ptB + 4 &&
            me.query_title("xianghuo") === "太微观·玉京香主";
        const wsB2 = wsC(), ptB2 = ptC(), xjB2 = xjC();
        XH.checkup(me);
        check("香火 2800 直升顶阶：补发 2–5 阶赏格（悟道石 +5、玄晶 +2800、悟道点 +4）与称号「太微观·玉京香主」，再 checkup 不重发",
            t5ok && wsC() === wsB2 && ptC() === ptB2 && xjC() === xjB2,
            "tier=" + me.query_temp("xh_tier", 0) + " ws+" + (wsC() - wsB) + " xj+" + (xjC() - xjB) + " pt+" + (ptC() - ptB) + " title=" + me.query_title("xianghuo"));
        xhOut = await cmd("xianghuo");
        check("顶阶面板：已至顶阶 · 法旨 5 阶之效（2.35 倍攻 · 暴击 +21%）· 五阶赏格俱打 ✓",
            /已至顶阶/.test(xhOut) && /2\.35 倍攻/.test(xhOut) && /暴击率 \+21%/.test(xhOut) && (xhOut.match(/已领/g) || []).length === 5,
            "已领=" + (xhOut.match(/已领/g) || []).length);
        const infoOut = await cmd("info");
        check("info 面板出现香火一行（太微观·5阶·玉京香主 + 香火数）",
            /香火：太微观/.test(infoOut) && /玉京香主/.test(infoOut) && /香火 2800/.test(infoOut),
            (infoOut.match(/香火：[^（<]*/) || [""])[0].slice(0, 40));

        /* —— 22.9 除恶：击杀本门宿敌 +30（每日至多 2 次），真走 MONSTER.die 钩子 —— */
        me.remove_temp("xh_foe_day"); me.remove_temp("xh_zhi_cd");
        const xhF0 = XH.xh(me);
        let foeA = null, foeB = null, foeC = null, foeD = null;
        NPC.CREATE("npc/yujie/que", me.environment, function (o) { foeA = o; });
        NPC.CREATE("npc/xuhai/piao", me.environment, function (o) { foeB = o; });
        const foePathOK = !!foeA && foeA.path === "yujie/que" && !!foeB && foeB.path === "xuhai/piao";
        if (foeA) { try { foeA.hp = 1; foeA.die(me); } catch (e) { log("  · 宿敌阙击杀异常 " + e.message); } }
        const xhF1 = XH.xh(me);
        if (foeB) { try { foeB.hp = 1; foeB.die(me); } catch (e) { log("  · 宿敌漂击杀异常 " + e.message); } }
        const xhF2 = XH.xh(me);
        check("除恶（真走 MONSTER.die 钩子）：杀无面朝臣·阙 +30、杀槎主·漂 +30，path 对得上，当日记 2/2",
            foePathOK && xhF1 === xhF0 + 30 && xhF2 === xhF1 + 30 && me.query_temp("xh_foe_day", 0) === 2,
            "path=" + foePathOK + " +" + (xhF1 - xhF0) + " +" + (xhF2 - xhF1) + " day=" + me.query_temp("xh_foe_day", 0));
        NPC.CREATE("npc/yujie/que", me.environment, function (o) { foeC = o; });
        if (foeC) { try { foeC.hp = 1; foeC.die(me); } catch (e) { log("  · 第三位宿敌击杀异常 " + e.message); } }
        check("除恶每日至多计 2 次：第三位宿敌照样倒下，香火不再加", XH.xh(me) === xhF2 && me.query_temp("xh_foe_day", 0) === 2, "xh=" + XH.xh(me));
        NPC.CREATE("npc/zhulin/zhuyeyao", me.environment, function (o) { foeD = o; });
        if (foeD) { try { foeD.hp = 1; foeD.die(me); } catch (e) { log("  · 非宿敌击杀异常 " + e.message); } }
        check("非本门宿敌不加香火（竹叶妖倒下，香火与除恶计次均不动）", XH.xh(me) === xhF2 && me.query_temp("xh_foe_day", 0) === 2);

        /* 收尾：清掉本段临时态 */
        for (const k of ["xh_zhi_cd", "xh_zhi_day"]) me.remove_temp(k);
        me.hp = me.max_hp; me.mp = me.max_mp;
    }
    /* ---------- 23. v1.3 壶天·芥子洞府灵田（横向：真实时间的栽种循环；不增等级、不增武学、不增副本） ---------- */
    const HT = WORLD.HUTIAN;
    {
        /* —— 23.1 载入结构 / 种子物件 —— */
        check("v1.3 壶天载入：7 味灵植 / 6 阶壤名 / 6 块地上限 / 开口 100 级 / 壤力与开垦牌价表 / 灵种按名、带籽、带藕皆认",
            HT.SEEDS.length === 7 && HT.SOIL_NAMES.join("/") === "薄壤/松壤/灵壤/宝壤/玉壤/仙壤" && HT.MAX_PLOT === 6 && HT.MIN_LEVEL === 100 &&
            HT.SOIL_COST.join(",") === "200,600,1800,5000,12000" && HT.SOIL_HARV.join(",") === "6,18,40,80,150" &&
            HT.PLOT_COST.map(c => c.money + "/" + c.xj + "/" + c.soil).join(" ") === "1500/0/0 4000/80/1 9000/240/2 20000/600/3 40000/1500/4" &&
            HT.SEEDS.map(s => s.id).join(",") === "wangyou,yusui,zhuguo,qianji,shiru,taiyin,wenxin" &&
            HT.SEEDS.map(s => s.mins).join(",") === "4,12,25,40,55,90,150" &&
            HT.SEEDS.map(s => s.soil).join(",") === "0,0,0,1,2,3,4" &&
            HT.SEEDS.map(s => s.care).join(",") === "0,0,1,1,2,2,3" &&
            HT.SEEDS.map(s => s.price).join(",") === "200,500,1500,3000,8000,20000,50000" &&
            HT.DIQI === 2 && HT.SOIL_TIME === 6 && HT.TITLE === "壶中主人" &&
            HT.find("忘忧草籽").id === "wangyou" && HT.find("草籽").id === "wangyou" && HT.find("问心莲藕").id === "wenxin" &&
            HT.find("牵机藤").id === "qianji" && HT.find("没有这味") === null,
            "seeds=" + HT.SEEDS.length + " care=" + HT.SEEDS.map(s => s.care).join(""));

        let sObjOK = 0, sErr = "";
        try {
            for (const s of HT.SEEDS) {
                const o = OBJ.CREATE("seed/" + s.id);
                if (o && o.seed === s.id && o.value === s.price && o.combined && o.transable && o.name.indexOf(s.name) >= 0) sObjOK++;
                else sErr += s.id + " ";
            }
        } catch (e) { sErr = e.message; }
        check("7 片种子物件都能实例化（seed 字段 / 种价 / 可堆叠可交易 / 名字里带灵植名）", sObjOK === 7, sErr || (sObjOK + "/7"));

        /* —— 23.2 未到百级：壶天未启 —— */
        try { me.end_fight(); } catch (e) { }
        me.fight_type = 0; me.enemy = []; me.state = null; me.release_time = 0;
        if (me.attack_handler) { try { clearTimeout(me.attack_handler); } catch (e) { } me.attack_handler = null; }
        for (const k of ["ht_plots", "ht_soil", "ht_harv"]) me.remove_temp(k);
        for (let i = 0; i < 6; i++) HT.clearPlot(me, i);
        const lvSave = me.level;
        me.level = 50;
        let htOut = await cmd("hutian");
        const htGateBuy = await cmd("hutian mai 忘忧草");
        const htGateKai = await cmd("hutian kai");
        const info50 = await cmd("info");
        check("未到 100 级：hutian 面板只给种玉人来历与门槛（壶天未启），mai / kai 皆拒，info 显示「壶天：未启」",
            /壶天 · 芥子洞府/.test(htOut) && htOut.indexOf("种玉人") >= 0 && /壶天未启/.test(htOut) && /须道行满 100 级/.test(htOut) &&
            htGateBuy.indexOf("壶天未启") >= 0 && htGateKai.indexOf("壶天未启") >= 0 && /壶天：未启/.test(info50),
            (htOut.match(/壶天未启[^<]*/) || [""])[0].slice(0, 36));
        me.level = lvSave;

        /* 备料：这一段的灵石 / 玄晶都从宽，只验机制与账目 */
        if ((me.money || 0) < 400000) me.add_money(400000 - (me.money || 0));
        me.add_obj("st/xuanjing", 50000);
        const seedCnt = (id) => { const o = me.find_obj_bypath("seed/" + id); return o ? o.count : 0; };
        const xjCnt = () => { const o = me.find_obj_bypath("st/xuanjing"); return o ? o.count : 0; };
        const wsCnt = () => { const o = me.find_obj_bypath("st/wudaoshi"); return o ? o.count : 0; };
        const yjCnt = () => { const o = me.find_obj_bypath("st/yuanjing"); return o ? o.count : 0; };
        const todayId = () => HT.todayId();

        /* —— 23.3 开局面板 —— */
        htOut = await cmd("hutian");
        const todaySeed = HT.byId(todayId());
        const htUnknown = await cmd("hutian hehe");
        check("hutian 面板（薄壤 · 1 块地 · 0 收成）：壤力 / 今日地气 / 第 1 块空地 / 七味种市（品 · 熟时 · 须壤 · 种价 · 照料 · 收成）/ 开垦与培土下一档；怪子令给用法",
            /壤力：薄壤（0 阶，熟时 −0%）/.test(htOut) && /地：1\/6 块/.test(htOut) && /累计收成：0 次/.test(htOut) &&
            htOut.indexOf("今日地气：" + todaySeed.name) >= 0 && /〔第 1 块〕空/.test(htOut) && htOut.indexOf("〔第 2 块〕") < 0 &&
            HT.SEEDS.every(s => htOut.indexOf(s.name + " " + s.grade) >= 0) &&
            htOut.indexOf("须薄壤　种价 200 灵石　照料 0 回") >= 0 && htOut.indexOf("须玉壤　种价 50000 灵石　照料 3 回") >= 0 &&
            /开垦：下块（第 2 块）要 1500 灵石/.test(htOut) && /培土：下一阶「松壤」要 玄晶 200 ＋ 累计收成 6 次/.test(htOut) &&
            htUnknown.indexOf("壶天不识") >= 0,
            "today=" + todayId());

        /* —— 23.4 买种：灵石不足被拒 / 扣灵石进背包 / 不认的种被拒 —— */
        const moneySave = me.money;
        me.money = 100;
        const htPoor = await cmd("hutian mai 忘忧草 1");
        me.money = moneySave;
        check("灵石不足买种被拒（身上 100 灵石，忘忧草籽要 200）：一分不扣、种子不进包",
            htPoor.indexOf("灵石不足") >= 0 && me.money === moneySave && seedCnt("wangyou") === 0, htPoor.slice(0, 50));
        const mB = me.money, wB = seedCnt("wangyou");
        htOut = await cmd("hutian mai 忘忧草 3");
        check("hutian mai 忘忧草 3：扣 600 灵石，忘忧草籽 +3（可堆叠的真物品）",
            me.money === mB - 600 && seedCnt("wangyou") === wB + 3 && /买了 忘忧草籽 ×3，花了 600 灵石/.test(htOut),
            "moneyΔ=" + (me.money - mB) + " seed=" + seedCnt("wangyou"));
        const htBadSeed = await cmd("hutian mai 龙肝凤髓 1");
        await cmd("hutian mai 忘忧草籽 1");
        check("种市不认的灵种被拒（龙肝凤髓）且不扣钱；带「籽」的写法照认（再买 1 粒 → 身上 4 粒、又扣 200 灵石）",
            htBadSeed.indexOf("种市上没有") >= 0 && seedCnt("wangyou") === wB + 4 && me.money === mB - 800,
            "seed=" + seedCnt("wangyou") + " moneyΔ=" + (me.money - mB));

        /* —— 23.5 播种：扁平 temp —— */
        htOut = await cmd("hutian zhong 1 忘忧草");
        const t0 = me.query_temp("ht_p0_t", 0);
        check("hutian zhong 1 忘忧草：ht_p0_s（种 id）/ ht_p0_t（毫秒数，format_temp 存得下）/ 照料 0，种子 −1",
            me.query_temp("ht_p0_s", null) === "wangyou" && typeof me.temp["ht_p0_s"] === "string" && typeof t0 === "number" &&
            typeof me.temp["ht_p0_t"] === "number" && Math.abs(Date.now() - t0) < 5000 && !me.query_temp("ht_p0_c", 0) &&
            seedCnt("wangyou") === 3 && /约 4 分钟后可收/.test(htOut),
            "t0=" + (Date.now() - t0) + "ms ago");
        const htOcc = await cmd("hutian zhong 1 忘忧草");
        const htNoPlot = await cmd("hutian zhong 2 忘忧草");
        check("地块占用再种被拒（还长着忘忧草）；未开垦的第 2 块被拒（你只有 1 块地）；种子不白扣",
            htOcc.indexOf("还长着忘忧草") >= 0 && htNoPlot.indexOf("你只有 1 块地") >= 0 && seedCnt("wangyou") === 3,
            htOcc.slice(0, 24) + " | " + htNoPlot.slice(0, 24));

        /* —— 23.6 未熟不可收；拨时刻后熟了可收 —— */
        const htEarly = await cmd("hutian shou 1");
        const htGrowPanel = await cmd("hutian");
        check("未熟收不得（还没熟 · 还差三分钟左右被拒，地里的苗不动）；面板写「忘忧草 · 生长中 · 还差 …」",
            htEarly.indexOf("还没熟") >= 0 && me.query_temp("ht_p0_s", null) === "wangyou" &&
            /〔第 1 块〕忘忧草 · 生长中 · 还差/.test(htGrowPanel) && htGrowPanel.indexOf("〔第 1 块〕忘忧草 · 生长中 · 还差") >= 0,
            htEarly.slice(0, 40));
        me.set_temp("ht_p0_t", Date.now() - (4 * 60000 + 5000));
        const htRipePanel = await cmd("hutian");
        const xj0 = xjCnt(), h0 = HT.harv(me);
        htOut = await cmd("hutian shou 1");
        const dqW = todayId() === "wangyou" ? HT.DIQI : 0;
        check("播种时刻拨回 4 分 05 秒：面板变「已熟可收（已过 …，再过 … 就老了）」，收得玄晶 ×" + (1 + dqW) + "（含地气），清地、累计收成 +1",
            /〔第 1 块〕忘忧草 · 已熟可收（已过/.test(htRipePanel) && /再过 .* 就老了/.test(htRipePanel) &&
            xjCnt() === xj0 + 1 + dqW && HT.harv(me) === h0 + 1 && !me.query_temp("ht_p0_s", null) &&
            htOut.indexOf("玄晶 ×" + (1 + dqW)) >= 0 && htOut.indexOf("忘忧草") >= 0,
            "xj+" + (xjCnt() - xj0) + " harv=" + HT.harv(me) + " today=" + todayId());
        const htNoSeed2 = await cmd("hutian zhong 1 玉髓稻");
        check("空地上种身上没有的灵种被拒（没有玉髓稻籽）", htNoSeed2.indexOf("没有玉髓稻籽") >= 0, htNoSeed2.slice(0, 36));

        /* —— 23.7 过熟即老：忘忧草宽限只 10 分钟 —— */
        await cmd("hutian zhong 1 忘忧草");
        const htNoCare = await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - (4 + 10 + 1) * 60000);
        const htWitherPanel = await cmd("hutian");
        const xjW = xjCnt(), hW = HT.harv(me);
        htOut = await cmd("hutian shou 1");
        check("忘忧草不必照料（shui 被拒「不用人操心」）；过熟 11 分钟（宽限 10 分已过）面板写「已枯」，shou 只收得一把碎叶：玄晶不涨、收成不计、地腾空",
            htNoCare.indexOf("不用人操心") >= 0 && /〔第 1 块〕忘忧草 · 已枯/.test(htWitherPanel) && htOut.indexOf("枯在地里") >= 0 &&
            xjCnt() === xjW && HT.harv(me) === hW && !me.query_temp("ht_p0_s", null),
            htOut.slice(0, 40));

        /* —— 23.8 拔除：未熟拔了，不返种子 —— */
        await cmd("hutian zhong 1 忘忧草");
        const sBefore = seedCnt("wangyou");
        htOut = await cmd("hutian qing 1");
        const htQing2 = await cmd("hutian qing 1");
        check("hutian qing 1：未熟忘忧草连根拔了（不返种子、不计收成），再拔空地被拒（本来就是空的）",
            htOut.indexOf("连根拔了") >= 0 && !me.query_temp("ht_p0_s", null) && seedCnt("wangyou") === sBefore && HT.harv(me) === hW &&
            htQing2.indexOf("本来就是空的") >= 0, htOut.slice(0, 40));

        /* —— 23.9 照料要应时：九转朱果（25 分 · 照料 1 回 · 疏果） —— */
        await cmd("hutian mai 九转朱果 3");
        htOut = await cmd("hutian zhong 1 九转朱果");
        const htCareEarly = await cmd("hutian shui 1");
        check("九转朱果种下即照料被拒：第 1 回应在播种后 12 分 30 秒（还差 …）",
            htCareEarly.indexOf("还不到时候") >= 0 && htCareEarly.indexOf("12 分 30 秒") >= 0 && !me.query_temp("ht_p0_c", 0),
            htCareEarly.slice(0, 56));
        me.set_temp("ht_p0_t", Date.now() - 13 * 60000);
        const htDuePanel = await cmd("hutian");
        htOut = await cmd("hutian shui 1");
        const htCareFull = await cmd("hutian shui 1");
        check("拨回 13 分钟（未熟）：面板提示「该照料了」，shui 疏果成功（照料 1/1），再 shui 被拒「照料足了」",
            htDuePanel.indexOf("该照料了") >= 0 && htOut.indexOf("疏果") >= 0 && htOut.indexOf("照料 1/1") >= 0 &&
            me.query_temp("ht_p0_c", 0) === 1 && htCareFull.indexOf("照料足了") >= 0, htOut.slice(0, 56));
        me.set_temp("ht_p0_t", Date.now() - (25 * 60000 + 3000));
        const xjZ = xjCnt();
        htOut = await cmd("hutian shou 1");
        const dqZ = todayId() === "zhuguo" ? HT.DIQI : 0;
        check("熟透收疏过果的朱果：玄晶 ×" + (8 + dqZ) + "（8 ＋ 地气 " + dqZ + "）",
            xjCnt() === xjZ + 8 + dqZ && htOut.indexOf("玄晶 ×" + (8 + dqZ)) >= 0, "xj+" + (xjCnt() - xjZ));
        await cmd("hutian zhong 1 九转朱果");
        me.set_temp("ht_p0_t", Date.now() - (25 * 60000 + 3000));
        const xjZ0 = xjCnt();
        htOut = await cmd("hutian shou 1");
        check("未疏果的朱果只结一把青蒂子：玄晶 ×" + (3 + dqZ) + "——照料与否差出两倍半",
            xjCnt() === xjZ0 + 3 + dqZ && htOut.indexOf("玄晶 ×" + (3 + dqZ)) >= 0, "xj+" + (xjCnt() - xjZ0));

        /* —— 23.10 壤力门槛：牵机藤须松壤（壤力 1） —— */
        await cmd("hutian mai 牵机藤 1");
        htOut = await cmd("hutian zhong 1 牵机藤");
        check("牵机藤只肯长在松壤以上：薄壤时种不下被拒（须壤力 1），种子不扣",
            htOut.indexOf("只肯长在松壤以上") >= 0 && !me.query_temp("ht_p0_s", null) && seedCnt("qianji") === 1, htOut.slice(0, 46));

        /* —— 23.11 培土：收成 / 玄晶 双门槛 —— */
        me.set_temp("ht_harv", 3);
        const htPeiShort = await cmd("hutian pei");
        me.set_temp("ht_harv", 6);
        const xjItem = me.find_obj_bypath("st/xuanjing");
        const xjHave = xjItem ? xjItem.count : 0;
        if (xjItem) me.remove_obj(xjItem, xjHave);
        const htPeiPoor = await cmd("hutian pei");
        me.add_obj("st/xuanjing", xjHave);
        check("培土双门槛：累计收成 3 次（须 6）被拒；收成够而玄晶 0 枚时被拒（须 200 枚）——壤力仍是薄壤",
            htPeiShort.indexOf("累计收成 6 次") >= 0 && htPeiShort.indexOf("只收了 3 次") >= 0 &&
            htPeiPoor.indexOf("玄晶不足") >= 0 && htPeiPoor.indexOf("要 200 枚") >= 0 && HT.soil(me) === 0,
            htPeiShort.slice(0, 34) + " | " + htPeiPoor.slice(0, 34));
        const xjP = xjCnt();
        htOut = await cmd("hutian pei");
        const htPanel2 = await cmd("hutian");
        check("培土（收成 6 次 + 玄晶 200）：壤力 0 → 1「松壤」，扣 200 玄晶；面板改「松壤（1 阶，熟时 −6%）」，玉髓稻 12 分→此地 11 分",
            HT.soil(me) === 1 && xjCnt() === xjP - 200 && /壤力升到了「松壤」/.test(htOut) &&
            /壤力：松壤（1 阶，熟时 −6%）/.test(htPanel2) && htPanel2.indexOf("熟时 12 分（此地 11 分）") >= 0 && htPanel2.indexOf("须松壤　种价 3000 灵石") >= 0,
            "soil=" + HT.soil(me) + " xjΔ=" + (xjCnt() - xjP));

        /* —— 23.12 开垦：三门槛 —— */
        const mK = me.money, xjK = xjCnt();
        htOut = await cmd("hutian kai");
        check("hutian kai 拓第 2 块地：1500 灵石、玄晶 0——地 1 → 2，账目对得上",
            HT.plots(me) === 2 && me.money === mK - 1500 && xjCnt() === xjK && /拓出第 2 块地（共 2 块）/.test(htOut),
            "plots=" + HT.plots(me));
        htOut = await cmd("hutian kai");
        check("hutian kai 拓第 3 块地：4000 灵石 + 80 玄晶（须壤力 1，松壤正够）——地 2 → 3",
            HT.plots(me) === 3 && me.money === mK - 5500 && xjCnt() === xjK - 80 && /拓出第 3 块地（共 3 块）/.test(htOut),
            "plots=" + HT.plots(me) + " xjΔ=" + (xjCnt() - xjK));
        const htKai4 = await cmd("hutian kai");
        check("拓第 4 块要壤力 ≥ 2（灵壤）：松壤时被拒，灵石与玄晶一分不动、地仍 3 块",
            htKai4.indexOf("须壤力 ≥ 2") >= 0 && htKai4.indexOf("灵壤") >= 0 && HT.plots(me) === 3 && me.money === mK - 5500 && xjCnt() === xjK - 80,
            htKai4.slice(0, 50));

        /* —— 23.13 牵机藤 · 借邻 —— */
        await cmd("hutian mai 牵机藤 1");
        await cmd("hutian mai 忘忧草 1");
        await cmd("hutian zhong 1 牵机藤");
        await cmd("hutian zhong 2 忘忧草");
        me.set_temp("ht_p1_t", Date.now() - (4 * 60000 + 60000));
        me.set_temp("ht_p0_t", Date.now() - 20 * 60000);
        const htQjCare = await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - (38 * 60000 + 3000));
        const xjQ = xjCnt();
        htOut = await cmd("hutian shou 1");
        const dqQ = todayId() === "qianji" ? HT.DIQI : 0;
        check("牵机藤（松壤 38 分）引藤后，借邻株（第 2 块已熟待收的忘忧草）一线生气：玄晶 ×" + (16 + dqQ) + "，附借邻文案，清地",
            htQjCare.indexOf("引藤") >= 0 && htQjCare.indexOf("照料 1/1") >= 0 && xjCnt() === xjQ + 16 + dqQ &&
            htOut.indexOf("玄晶 ×" + (16 + dqQ)) >= 0 && htOut.indexOf("借来一线生气") >= 0 && !me.query_temp("ht_p0_s", null),
            "xj+" + (xjCnt() - xjQ) + " dq=" + dqQ);
        const xjW2 = xjCnt();
        await cmd("hutian shou 2");
        const dqWy = todayId() === "wangyou" ? HT.DIQI : 0;
        check("第 2 块忘忧草过了 1 分才收（宽限剩 9 分）照样收得玄晶 ×" + (1 + dqWy) + "——宽限之内都不算老",
            xjCnt() - xjW2 === 1 + dqWy, "xj+" + (xjCnt() - xjW2));
        await cmd("hutian zhong 1 牵机藤");
        me.set_temp("ht_p0_t", Date.now() - 20 * 60000);
        await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - (38 * 60000 + 3000));
        const xjQ2 = xjCnt();
        htOut = await cmd("hutian shou 1");
        check("牵机藤无邻可借（邻地空着）：只结玄晶 ×" + (10 + dqQ) + "，不出借邻文案",
            xjCnt() - xjQ2 === 10 + dqQ && htOut.indexOf("借来一线生气") < 0 && htOut.indexOf("玄晶 ×" + (10 + dqQ)) >= 0,
            "xj+" + (xjCnt() - xjQ2));

        /* —— 23.14 培土到灵壤 → 石乳芝两回照料 —— */
        me.set_temp("ht_harv", 17);
        const htPei17 = await cmd("hutian pei");
        me.set_temp("ht_harv", 18);
        const xjS2 = xjCnt();
        htOut = await cmd("hutian pei");
        check("培土再验双门槛：收成 17 次（须 18）被拒；补到 18 次后壤力 1 → 2「灵壤」，扣 600 玄晶",
            htPei17.indexOf("累计收成 18 次") >= 0 && HT.soil(me) === 2 && xjCnt() === xjS2 - 600 && /「灵壤」/.test(htOut),
            "soil=" + HT.soil(me) + " xjΔ=" + (xjCnt() - xjS2));
        await cmd("hutian mai 石乳芝 2");
        htOut = await cmd("hutian zhong 1 石乳芝");
        const htS1Early = await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - (16 * 60000 + 2000));
        const htS1 = await cmd("hutian shui 1");
        const htS2Early = await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - 33 * 60000);
        const htS2 = await cmd("hutian shui 1");
        check("石乳芝（灵壤 48 分）两回照料各有其时：立刻照被拒（须 16 分）→ 16 分后「拭石」（1/2）→ 再照被拒（第 2 回须 32 分）→ 33 分后「覆苔」（2/2）",
            htS1Early.indexOf("还不到时候") >= 0 && htS1.indexOf("拭石") >= 0 && htS1.indexOf("照料 1/2") >= 0 &&
            htS2Early.indexOf("还不到时候") >= 0 && htS2.indexOf("覆苔") >= 0 && htS2.indexOf("照料 2/2") >= 0 && me.query_temp("ht_p0_c", 0) === 2,
            htS1.slice(0, 26) + " | " + htS2Early.slice(0, 26));
        me.set_temp("ht_p0_t", Date.now() - (48 * 60000 + 3000));
        const wsS = wsCnt(), xjS = xjCnt();
        htOut = await cmd("hutian shou 1");
        const dqS = todayId() === "shiru" ? HT.DIQI : 0;
        check("石乳芝照料满两回收得悟道石 ×1（今日地气若轮到石乳芝另 +2 玄晶）",
            wsCnt() === wsS + 1 && xjCnt() === xjS + dqS && htOut.indexOf("悟道石 ×1") >= 0, "ws+" + (wsCnt() - wsS) + " xj+" + (xjCnt() - xjS));
        await cmd("hutian zhong 1 石乳芝");
        me.set_temp("ht_p0_t", Date.now() - (16 * 60000 + 2000));
        await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - (48 * 60000 + 3000));
        const xjS3 = xjCnt(), wsS3 = wsCnt();
        htOut = await cmd("hutian shou 1");
        check("石乳芝只照料一回收玄晶 ×" + (12 + dqS) + "（不给悟道石）",
            wsCnt() === wsS3 && xjCnt() === xjS3 + 12 + dqS && htOut.indexOf("玄晶 ×" + (12 + dqS)) >= 0, "xj+" + (xjCnt() - xjS3));

        /* —— 23.15 培土到宝壤 / 玉壤 / 仙壤（含称号） —— */
        me.set_temp("ht_harv", 40); const p3 = await cmd("hutian pei");
        const ok3 = HT.soil(me) === 3 && /「宝壤」/.test(p3);
        me.set_temp("ht_harv", 80); const p4 = await cmd("hutian pei");
        const ok4 = HT.soil(me) === 4 && /「玉壤」/.test(p4);
        me.set_temp("ht_harv", 150); const xj5 = xjCnt(); const p5 = await cmd("hutian pei");
        const ok5 = HT.soil(me) === 5 && /「仙壤」/.test(p5) && me.query_title("hutian") === "壶中主人" && xjCnt() === xj5 - 12000;
        const p6 = await cmd("hutian pei");
        check("培土一路到仙壤（宝壤 1800 / 玉壤 5000 / 仙壤 12000 玄晶）：壤力 5、得称号「壶中主人」，再培被拒（已是仙壤）",
            ok3 && ok4 && ok5 && p6.indexOf("已是仙壤") >= 0, "soil=" + HT.soil(me) + " title=" + me.query_title("hutian"));

        /* —— 23.16 太阴昙：两回照料换元晶 ×1 —— */
        await cmd("hutian mai 太阴昙 1");
        await cmd("hutian zhong 1 太阴昙");
        me.set_temp("ht_p0_t", Date.now() - 22 * 60000);
        await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - 43 * 60000);
        const htTai2 = await cmd("hutian shui 1");
        check("太阴昙（仙壤 63 分）两回照料：22 分「敛露」（1/2）、43 分「遮灯」（2/2）", htTai2.indexOf("遮灯") >= 0 && htTai2.indexOf("照料 2/2") >= 0, htTai2.slice(0, 30));
        me.set_temp("ht_p0_t", Date.now() - (63 * 60000 + 3000));
        const yjT = yjCnt(), xjT = xjCnt();
        htOut = await cmd("hutian shou 1");
        const dqT = todayId() === "taiyin" ? HT.DIQI : 0;
        check("太阴昙照料满两回收得元晶 ×1（今日地气若轮到太阴昙另 +2 玄晶）",
            yjCnt() === yjT + 1 && xjCnt() === xjT + dqT && htOut.indexOf("元晶 ×1") >= 0, "yj+" + (yjCnt() - yjT));

        /* —— 23.17 问心莲：三回洗心（换水 / 洗心 / 叩莲） —— */
        await cmd("hutian mai 问心莲 2");
        await cmd("hutian zhong 1 问心莲");
        const htWEarly = await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - 27 * 60000);
        const htW1 = await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - 53 * 60000);
        const htW2 = await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - 79 * 60000);
        const htW3 = await cmd("hutian shui 1");
        check("问心莲（仙壤 105 分）三回洗心各有其时：立刻照被拒（须 26 分 15 秒），换水（1/3）→ 洗心（2/3）→ 叩莲（3/3）",
            htWEarly.indexOf("还不到时候") >= 0 && htWEarly.indexOf("26 分 15 秒") >= 0 &&
            htW1.indexOf("换水") >= 0 && htW1.indexOf("照料 1/3") >= 0 && htW2.indexOf("洗心") >= 0 && htW2.indexOf("照料 2/3") >= 0 &&
            htW3.indexOf("叩莲") >= 0 && htW3.indexOf("照料 3/3") >= 0 && me.query_temp("ht_p0_c", 0) === 3,
            htW1.slice(0, 22) + " | " + htW2.slice(0, 22) + " | " + htW3.slice(0, 22));
        me.set_temp("ht_p0_t", Date.now() - (105 * 60000 + 3000));
        const wsW = wsCnt(), xjW3 = xjCnt();
        htOut = await cmd("hutian shou 1");
        const dqN = todayId() === "wenxin" ? HT.DIQI : 0;
        check("问心莲三回全：收得悟道石 ×2（今日地气若轮到问心莲另 +2 玄晶）",
            wsCnt() === wsW + 2 && xjCnt() === xjW3 + dqN && htOut.indexOf("悟道石 ×2") >= 0, "ws+" + (wsCnt() - wsW));
        await cmd("hutian zhong 1 问心莲");
        me.set_temp("ht_p0_t", Date.now() - 27 * 60000); await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - 53 * 60000); await cmd("hutian shui 1");
        me.set_temp("ht_p0_t", Date.now() - (105 * 60000 + 3000));
        const wsW2 = wsCnt();
        htOut = await cmd("hutian shou 1");
        check("问心莲只洗两回心：得悟道石 ×1——差的那一回，换不回第二粒白子",
            wsCnt() === wsW2 + 1 && htOut.indexOf("悟道石 ×1") >= 0 && htOut.indexOf("悟道石 ×2") < 0, "ws+" + (wsCnt() - wsW2));

        /* —— 23.18 玉髓稻：玄晶 + 修为（升一级所需的 2%） —— */
        await cmd("hutian mai 玉髓稻 1");
        const expYield = Math.round(WORLD.BAL.expNeed(me.level || 0) * 0.02);
        const xjY = xjCnt();
        htOut = await cmd("hutian zhong 1 玉髓稻");
        me.set_temp("ht_p0_t", Date.now() - (8 * 60000 + 3000));
        const htY = await cmd("hutian shou 1");
        const dqY = todayId() === "yusui" ? HT.DIQI : 0;
        check("玉髓稻（仙壤 8 分）：玄晶 ×" + (2 + dqY) + " ＋ 修为 " + expYield + "（升一级所需的 2%，按 expNeed(level)×0.02 取整）",
            xjCnt() - xjY === 2 + dqY && htY.indexOf("修为 " + expYield) >= 0 && htY.indexOf("你获得了" + expYield + "点修为") >= 0,
            "exp=" + expYield + " xj+" + (xjCnt() - xjY));

        /* —— 23.19 连开第 4 / 5 / 6 块地，六块满 —— */
        const mK2 = me.money, xjK2 = xjCnt();
        const k4 = await cmd("hutian kai"), k5 = await cmd("hutian kai"), k6 = await cmd("hutian kai");
        const k7 = await cmd("hutian kai");
        check("壤力够后连开第 4 / 5 / 6 块（9000+240、20000+600、40000+1500）：共耗 69000 灵石 + 2340 玄晶，地 6/6；再开被拒（撑破葫芦）",
            HT.plots(me) === 6 && me.money === mK2 - 69000 && xjCnt() === xjK2 - 2340 &&
            k4.indexOf("共 4 块") >= 0 && k5.indexOf("共 5 块") >= 0 && k6.indexOf("共 6 块") >= 0 && k7.indexOf("撑破") >= 0,
            "plots=" + HT.plots(me) + " moneyΔ=" + (me.money - mK2) + " xjΔ=" + (xjCnt() - xjK2));

        /* —— 23.20 终局面板 / info / temp 扁平口径 —— */
        const htFinal = await cmd("hutian");
        const infoEnd = await cmd("info");
        check("终局面板：壤力 仙壤（熟时 −30%）· 地 6/6 · 第 6 块在列 · 六块地已满 / 已是仙壤；info 一行「壶天：仙壤　地 6/6 块」",
            /壤力：仙壤（5 阶，熟时 −30%）/.test(htFinal) && /地：6\/6 块/.test(htFinal) && /〔第 6 块〕空/.test(htFinal) &&
            htFinal.indexOf("六块地已满") >= 0 && htFinal.indexOf("已是仙壤") >= 0 && infoEnd.indexOf("壶天：仙壤　地 6/6 块") >= 0,
            (infoEnd.match(/壶天：[^（<\n]*/) || [""])[0].slice(0, 30));
        const htPlainTemps = Object.keys(me.temp || {}).filter(k => k.indexOf("ht_") === 0).every(k => {
            const v = me.temp[k];
            return v === null || typeof v === "number" || typeof v === "string";
        });
        check("壶天的 temp 全是扁平数值 / 字符串（format_temp 存得下，无对象、无数组）", htPlainTemps,
            Object.keys(me.temp || {}).filter(k => k.indexOf("ht_") === 0).join(","));

        /* —— 23.21 被拒的子令不得多吐一句引擎的「什么？」 —— */
        const htNoise = [htPoor, htOcc, htNoPlot, htEarly, htKai4, htPeiShort, htPeiPoor, htCareEarly, htNoSeed2, htBadSeed];
        check("被拒的壶天子令只回自家一句理，不夹带引擎的「什么？」（enter 不把 H.* 的 false 往外传）",
            htNoise.every(t => t.indexOf("什么？") < 0), htNoise.filter(t => t.indexOf("什么？") >= 0).length + "/" + htNoise.length + " 带噪声");

        /* 收尾：把这一段的地腾干净 */
        for (let i = 0; i < 6; i++) HT.clearPlot(me, i);
        me.hp = me.max_hp; me.mp = me.max_mp;
    }
    /* ---------- 24. v1.4 骨铭·装备词条（横向：铭槽 / 洗骨 / 定铭 / 铭意共鸣；不增等级、不增武学、不增副本） ---------- */
    const GM = WORLD.GUMING;
    {
        const gmXj = () => { const o = me.find_obj_bypath("st/xuanjing"); return o ? o.count : 0; };
        const gmOldW = me.equipment ? me.equipment[EQUIP_TYPE.WEAPON] : null;
        me.add_obj("st/xuanjing", 200000);

        /* —— 24.1 载入结构 —— */
        check("v1.4 骨铭载入：23 铭（攻 9 / 守 9 / 行 5）· 23 个互不相同的属性键 · 槽 0/1/1/2/2/3 · 精炼 6 加一 · 上限 4 · 价 80→1500 · 定铭 ×5 · 共鸣 1.2/1.5/1.8；认全名 / 不认瞎编",
            GM.AFFIX.length === 23 &&
            GM.AFFIX.filter(a => a.cls === "gong").length === 9 && GM.AFFIX.filter(a => a.cls === "shou").length === 9 && GM.AFFIX.filter(a => a.cls === "xing").length === 5 &&
            new Set(GM.AFFIX.map(a => a.key)).size === 23 &&
            GM.slots({ is_equipment: true, grade: 1, level: 0 }) === 0 && GM.slots({ is_equipment: true, grade: 2, level: 0 }) === 1 &&
            GM.slots({ is_equipment: true, grade: 6, level: 5 }) === 3 && GM.slots({ is_equipment: true, grade: 6, level: 6 }) === 4 &&
            GM.slots({ is_equipment: true, grade: 3, level: 12 }) === 2 &&
            GM.cost({ grade: 2 }, 0) === 80 && GM.cost({ grade: 6 }, 3) === 6000 && GM.dingCost({ grade: 6 }) === 7500 &&
            GM.MUL[2] === 1.2 && GM.MUL[3] === 1.5 && GM.MUL[4] === 1.8 &&
            GM.find("破锋").id === "pofeng" && GM.find("穿杨").id === "chuanyang" && GM.find("摧坚").id === "cuijian" && GM.find("没有这条") === null,
            "affix=" + GM.AFFIX.length);

        /* —— 24.2 品阶门槛：绿品不承铭 —— */
        const gmGreen = OBJ.CREATE("eq/chenzhou/dao");
        me.add_obj(gmGreen);
        const gmGreenXi = await cmd("guming xi 沉舟刀");
        const gmGreenD = await cmd("guming 沉舟刀");
        check("绿品凡器（沉舟刀）无铭槽：guming xi 被拒「绿品凡器骨头太软」，guming 看它只回「不承骨铭」，不落任何铭",
            GM.slots(gmGreen) === 0 && gmGreenXi.indexOf("骨头太软") >= 0 && gmGreenD.indexOf("不承骨铭") >= 0 && !(gmGreen.temp && gmGreen.temp.gm),
            gmGreenXi.slice(0, 40));

        /* —— 24.3 全谱面板 —— */
        let gmOut = await cmd("guming");
        check("guming 面板：由头 / 铭槽与精炼口径 / 洗骨价（80/200/400/800/1500）/ 定铭价（×5）/ 共鸣三档 / 三脉二十三铭逐条（名 · id · 蓝→红五档）",
            gmOut.indexOf("器物骨上的一句") >= 0 && gmOut.indexOf("〔攻脉〕") >= 0 && gmOut.indexOf("〔守脉〕") >= 0 && gmOut.indexOf("〔行脉〕") >= 0 &&
            GM.AFFIX.every(a => gmOut.indexOf(a.name + "</wht>（" + a.id + "）") >= 0 && gmOut.indexOf(a.vals.join("/")) >= 0) &&
            gmOut.indexOf("精炼 ≥ 6 再 +1 槽") >= 0 && gmOut.indexOf("80（蓝）/ 200（金）/ 400（紫）/ 800（橙）/ 1500（红）") >= 0 &&
            gmOut.indexOf("蓝 400 / 金 1000 / 紫 2000 / 橙 4000 / 红 7500") >= 0 && gmOut.indexOf("×1.2 / ×1.5 / ×1.8") >= 0,
            (gmOut.match(/〔[^〕]+〕/g) || []).join(""));

        /* —— 24.4 蓝品（狐尾索，1 槽）：穿上看、立基线 —— */
        const gmBlue = OBJ.CREATE("eq/huci/suo");
        me.add_obj(gmBlue);
        me.equip(gmBlue);
        me.recount();
        const gmBase = {};
        for (const a of GM.AFFIX) gmBase[a.key] = me.query_prop(a.key);
        const gmD0 = await cmd("guming 狐尾索");
        check("蓝品 1 槽（狐尾索）：guming 看它 0/1 槽 · 槽一未刻 · 洗骨 80 玄晶（锁 1 槽 160 · 锁 2 槽 240 · 锁 3 槽 320）· 定铭 400 玄晶",
            GM.slots(gmBlue) === 1 && me.equipment[EQUIP_TYPE.WEAPON] === gmBlue &&
            gmD0.indexOf("铭槽：0/1") >= 0 && gmD0.indexOf("未刻") >= 0 &&
            gmD0.indexOf("洗骨 80 玄晶（锁 1 槽 160 · 锁 2 槽 240 · 锁 3 槽 320）　定铭 400 玄晶") >= 0,
            gmD0.slice(0, 60));

        /* —— 24.5 洗骨（全洗，随机一铭）：扣 80 玄晶，当刻生效 —— */
        let gx = gmXj();
        gmOut = await cmd("guming xi 狐尾索");
        const gmId1 = gmBlue.temp && gmBlue.temp.gm;
        const gmA1 = GM.BY_ID[gmId1];
        const gmExp1 = gmA1 ? Math.round(GM.val(gmA1, 2)) : -1;
        me.recount();
        check("洗骨（狐尾索，全洗）：扣 80 玄晶、耗材账对；槽一落一句新铭，输出给名字与实数；temp.gm 是单 id 字符串",
            gmXj() === gx - 80 && !!gmA1 && gmBlue.temp.gm === gmId1 && !/,/.test(gmId1) &&
            gmOut.indexOf(gmA1.name) >= 0 && gmOut.indexOf("耗玄晶 80 枚") >= 0 && gmOut.indexOf("—— 骨铭 ——") < 0,
            "gm=" + gmId1 + " xjΔ=" + (gmXj() - gx));
        check("新铭即刻生效：" + (gmA1 ? gmA1.name + " → " + gmA1.key + " 基线上浮 +" + gmExp1 : "?") + "（query_prop 叠加，与悟道 / 玄枢盘同层相加）",
            !!gmA1 && Math.abs(me.query_prop(gmA1.key) - gmBase[gmA1.key] - gmExp1) < 0.01,
            "key=" + (gmA1 && gmA1.key) + " qp=" + (gmA1 && me.query_prop(gmA1.key)) + " base=" + (gmA1 && gmBase[gmA1.key]));

        /* —— 24.6 锁槽洗骨：锁住的槽原样保留，耗 ×(1+锁数) —— */
        gx = gmXj();
        gmOut = await cmd("guming xi 狐尾索 1");
        check("锁槽洗骨（锁槽一）：耗 80 × (1+1) = 160 玄晶，锁住的槽原样保留（仍是「" + (gmA1 ? gmA1.name : "?") + "」）",
            gmXj() === gx - 160 && gmBlue.temp.gm === gmId1 && gmOut.indexOf("耗玄晶 160 枚") >= 0 && gmOut.indexOf("锁 1 槽") >= 0,
            "xjΔ=" + (gmXj() - gx) + " gm=" + gmBlue.temp.gm);
        const gmLockBad = await cmd("guming xi 狐尾索 2");
        check("槽号越界（狐尾索只 1 槽，却要锁第 2 槽）被拒：不扣玄晶、铭不动",
            gmLockBad.indexOf("只有 1 个铭槽") >= 0 && gmBlue.temp.gm === gmId1 && gmXj() === gx - 160, gmLockBad.slice(0, 40));

        /* 摆成确定态：槽一刻「见隙」（bj_per +3） */
        GM.write(gmBlue, ["jianxi"]);
        me.recount();

        /* —— 24.7 定铭：指哪刻哪，扣 400（80×5）；recount 已跑 —— */
        gx = gmXj();
        gmOut = await cmd("guming ding 狐尾索 1 破锋");
        const expGj = parseInt(me.str + (me.query_prop("gj") + me.query_prop("str") * me.str / 10) * (100 + me.query_prop("gj_per")) / 100);
        check("定铭（狐尾索 1 破锋）：扣 400 玄晶（80×5），槽一刻成破锋 +4%（蓝档）；recount 已跑，gj 与公式严丝合缝；铭辞随铭同出",
            gmBlue.temp.gm === "pofeng" && gmXj() === gx - 400 &&
            Math.abs(me.query_prop("gj_per") - gmBase.gj_per - 4) < 0.01 && me.gj === expGj &&
            gmOut.indexOf("攻击 +4%") >= 0 && gmOut.indexOf("铸剑的人临收手") >= 0,
            "gj_per=" + me.query_prop("gj_per") + " base=" + gmBase.gj_per + " xjΔ=" + (gmXj() - gx));
        const gmDup = await cmd("guming ding 狐尾索 1 破锋");
        check("同槽已刻着同一条（再定破锋）被拒：不扣玄晶", gmDup.indexOf("已经刻着") >= 0 && gmXj() === gx - 400, gmDup.slice(0, 30));
        const gmUnknown = await cmd("guming ding 狐尾索 1 天马行空");
        check("定铭不认的词条（天马行空）被拒：不扣玄晶、铭不动",
            gmUnknown.indexOf("骨铭里没有") >= 0 && gmBlue.temp.gm === "pofeng" && gmXj() === gx - 400, gmUnknown.slice(0, 30));
        const gmNoSlot = await cmd("guming ding 狐尾索 3 见隙");
        check("定铭槽号越界（狐尾索 3 号槽）被拒", gmNoSlot.indexOf("只有 1 个铭槽") >= 0 && gmXj() === gx - 400, gmNoSlot.slice(0, 30));

        /* —— 24.8 玄晶不足：洗骨 / 定铭都拦住，账与铭一分不动 —— */
        const gmXjObj = me.find_obj_bypath("st/xuanjing");
        const gmXjHave = gmXjObj ? gmXjObj.count : 0;
        if (gmXjObj) me.remove_obj(gmXjObj, gmXjHave);
        const gmPoorXi = await cmd("guming xi 狐尾索");
        const gmPoorDing = await cmd("guming ding 狐尾索 1 摧坚");
        me.add_obj("st/xuanjing", gmXjHave);
        check("玄晶 0 枚：洗骨被拒（要 80 枚）、定铭被拒（要 400 枚），铭仍是破锋，玄晶补回后分毫不差",
            gmPoorXi.indexOf("玄晶不足") >= 0 && gmPoorDing.indexOf("玄晶不足") >= 0 &&
            gmBlue.temp.gm === "pofeng" && gmXj() === gmHave0(gmXjHave),
            gmPoorXi.slice(0, 30));
        function gmHave0(v) { return v; }

        /* —— 24.9 紫品（霜骸刀，2 槽）：一条无共鸣，两条同脉 ×1.2 —— */
        const gmPurple = OBJ.CREATE("eq/shuanghaigu/dao");
        me.add_obj(gmPurple);
        me.equip(gmPurple);
        me.recount();
        const gmP0 = { gj_per: me.query_prop("gj_per"), bj_per: me.query_prop("bj_per") };
        const gmPD = await cmd("guming 霜骸刀");
        gx = gmXj();
        gmOut = await cmd("guming ding 霜骸刀 1 破锋");
        const qpP1 = me.query_prop("gj_per");
        gmOut = await cmd("guming ding 霜骸刀 2 见隙");
        me.recount();
        check("紫品 2 槽（霜骸刀）：定铭各扣 2000；一条攻脉时破锋 +9%（不共鸣），补上见隙成同脉两条 → 破锋 9×1.2=10.8→11、见隙 6×1.2=7.2→7；面板见「共鸣 ×1.2」",
            GM.slots(gmPurple) === 2 && gmXj() === gx - 4000 && gmPurple.temp.gm === "pofeng,jianxi" &&
            Math.abs(qpP1 - gmP0.gj_per - 9) < 0.01 &&
            Math.abs(me.query_prop("gj_per") - gmP0.gj_per - 11) < 0.01 && Math.abs(me.query_prop("bj_per") - gmP0.bj_per - 7) < 0.01 &&
            gmOut.indexOf("共鸣 ×1.2") >= 0 && gmOut.indexOf("〈铭意共鸣·攻脉 2 条〉同脉各 ×1.2") >= 0,
            "gj_perΔ=" + (me.query_prop("gj_per") - gmP0.gj_per) + " bj_perΔ=" + (me.query_prop("bj_per") - gmP0.bj_per));
        check("紫品详情：洗骨 400 玄晶（锁 1 槽 800 · 锁 2 槽 1200 · 锁 3 槽 1600）　定铭 2000 玄晶",
            gmPD.indexOf("洗骨 400 玄晶（锁 1 槽 800 · 锁 2 槽 1200 · 锁 3 槽 1600）　定铭 2000 玄晶") >= 0 && gmPD.indexOf("铭槽：0/2") >= 0,
            (gmPD.match(/洗骨[^　]*/) || [""])[0]);

        /* —— 24.10 橙品（定潮棍，2 槽）价目在面板上 —— */
        const gmOrange = OBJ.CREATE("eq/bishui/gun");
        me.add_obj(gmOrange);
        const gmOD = await cmd("guming 定潮棍");
        check("橙品 2 槽（定潮棍）：面板价目洗骨 800 玄晶（锁 1 槽 1600 · 锁 2 槽 2400 · 锁 3 槽 3200）　定铭 4000 玄晶",
            GM.slots(gmOrange) === 2 && gmOD.indexOf("洗骨 800 玄晶（锁 1 槽 1600 · 锁 2 槽 2400 · 锁 3 槽 3200）　定铭 4000 玄晶") >= 0,
            (gmOD.match(/洗骨[^　]*/) || [""])[0]);

        /* —— 24.11 红品（白露薄刀，精炼 6）→ 4 槽；四铭同脉 → ×1.8 —— */
        const gmRed = OBJ.CREATE("eq/bailu/dao");
        gmRed.level_up(6);
        me.add_obj(gmRed);
        me.equip(gmRed);
        me.recount();
        const gmR0 = {};
        for (const k of ["gj_per", "bj_per", "add_bjsh_per", "diff_fy_per"]) gmR0[k] = me.query_prop(k);
        gx = gmXj();
        const gmD1 = await cmd("guming ding 白露薄刀 1 破锋");
        await cmd("guming ding 白露薄刀 2 见隙");
        const gmD3 = await cmd("guming ding 白露薄刀 3 摧坚");
        const gmD4 = await cmd("guming ding 白露薄刀 4 贯甲");
        me.recount();
        const gmRD = await cmd("guming 白露薄刀");
        const gmProps4 = GM.propsOf(gmRed);
        check("红品 + 精炼 6 → 4 槽（白露薄刀）：四次定铭共扣 30000 玄晶（7500×4）；四铭同属攻脉 → 共鸣 ×1.8：破锋 16×1.8→29、见隙 18、摧坚 24×1.8→43、贯甲 12×1.8→22",
            GM.slots(gmRed) === 4 && gmXj() === gx - 30000 && gmRed.temp.gm === "pofeng,jianxi,cuijian,guanjia" &&
            gmProps4.gj_per === 29 && gmProps4.bj_per === 18 && gmProps4.add_bjsh_per === 43 && gmProps4.diff_fy_per === 22 &&
            Math.abs(me.query_prop("gj_per") - gmR0.gj_per - 29) < 0.01 && Math.abs(me.query_prop("bj_per") - gmR0.bj_per - 18) < 0.01 &&
            Math.abs(me.query_prop("add_bjsh_per") - gmR0.add_bjsh_per - 43) < 0.01 && Math.abs(me.query_prop("diff_fy_per") - gmR0.diff_fy_per - 22) < 0.01 &&
            gmD3.indexOf("〈铭意共鸣·攻脉 3 条〉同脉各 ×1.5") >= 0 && gmD4.indexOf("〈铭意共鸣·攻脉 4 条〉同脉各 ×1.8") >= 0,
            "props=" + JSON.stringify(gmProps4));
        check("红品面板：4/4 槽 · 四槽逐条（名字 / 脉属 / 实数 / 铭辞）· 洗骨 1500 玄晶（锁 1 槽 3000 · 锁 2 槽 4500 · 锁 3 槽 6000）　定铭 7500 玄晶",
            gmRD.indexOf("铭槽：4/4") >= 0 && gmRD.indexOf("洗骨 1500 玄晶（锁 1 槽 3000 · 锁 2 槽 4500 · 锁 3 槽 6000）　定铭 7500 玄晶") >= 0 &&
            ["破锋", "见隙", "摧坚", "贯甲"].every(n => gmRD.indexOf("<hig>" + n + "</hig>（攻脉）") >= 0) &&
            gmRD.indexOf("攻击 +29%") >= 0 && gmRD.indexOf("暴击 +18%") >= 0 && gmRD.indexOf("暴击伤害 +43%") >= 0 && gmRD.indexOf("忽视防御 +22%") >= 0 &&
            gmRD.indexOf("铸剑的人临收手") >= 0 && gmRD.indexOf("披甲的怕的不是重刃") >= 0,
            (gmRD.match(/铭槽：[0-9]+\/[0-9]+/) || [""])[0]);
        check("定铭输出带铭辞：定破锋时实算 +16% 并出「铸剑的人临收手」；定贯甲（第 4 条攻脉）实算 +22%（12×1.8）并出它自己的铭辞",
            gmD1.indexOf("攻击 +16%") >= 0 && gmD1.indexOf("铸剑的人临收手") >= 0 &&
            gmD4.indexOf("忽视防御 +22%") >= 0 && gmD4.indexOf("披甲的怕的不是重刃") >= 0,
            (gmD4.match(/忽视防御[^　]*/) || [""])[0]);

        /* —— 24.12 精炼退回：4 槽 → 3 槽，第 4 槽暂不生效、共鸣降档；temp.gm 四个 id 仍留着 —— */
        gmRed.level_up(3); me.recount();
        const gmArrL = (gmRed.temp.gm || "").split(",");
        check("精炼退回 6→3：铭槽 4→3，第 4 槽（贯甲）暂不生效，共鸣 ×1.8 → ×1.5（破锋 24 / 见隙 15 / 摧坚 36，忽视防御归零）；temp.gm 四个 id 原封留着",
            GM.slots(gmRed) === 3 && gmArrL.length === 4 && gmArrL[3] === "guanjia" &&
            Math.abs(me.query_prop("gj_per") - gmR0.gj_per - 24) < 0.01 &&
            Math.abs(me.query_prop("bj_per") - gmR0.bj_per - 15) < 0.01 &&
            Math.abs(me.query_prop("add_bjsh_per") - gmR0.add_bjsh_per - 36) < 0.01 &&
            Math.abs(me.query_prop("diff_fy_per") - gmR0.diff_fy_per) < 0.01,
            "gj_perΔ=" + (me.query_prop("gj_per") - gmR0.gj_per) + " fyΔ=" + (me.query_prop("diff_fy_per") - gmR0.diff_fy_per));
        gmRed.level_up(6); me.recount();
        check("精炼复回 6：第 4 槽的贯甲回来、共鸣回 ×1.8（破锋 +29 / 贯甲 +22）",
            GM.slots(gmRed) === 4 && Math.abs(me.query_prop("gj_per") - gmR0.gj_per - 29) < 0.01 && Math.abs(me.query_prop("diff_fy_per") - gmR0.diff_fy_per - 22) < 0.01,
            "gj_perΔ=" + (me.query_prop("gj_per") - gmR0.gj_per));

        /* —— 24.13 锁槽上限：4 槽全锁被拒 —— */
        gx = gmXj();
        const gmLock4 = await cmd("guming xi 白露薄刀 1 2 3 4");
        check("一次锁 4 槽被拒「一次至多锁 3 槽」：不扣玄晶、铭不动",
            gmLock4.indexOf("至多锁 3 槽") >= 0 && gmXj() === gx && gmRed.temp.gm === "pofeng,jianxi,cuijian,guanjia", gmLock4.slice(0, 40));

        /* —— 24.14 全洗：六连洗，每次四槽互不重复，且都各扣 1500 —— */
        gx = gmXj();
        let gmDupBad = 0, gmSixOK = 0, gmSixSample = "";
        for (let i = 0; i < 6; i++) {
            const before = gmRed.temp.gm;
            const o = await cmd("guming xi 白露薄刀");
            const arr = (gmRed.temp.gm || "").split(",");
            const set = new Set(arr);
            if (arr.length === 4 && set.size === 4 && arr.every(x => GM.BY_ID[x]) && gmRed.temp.gm !== before) gmSixOK++;
            else gmDupBad++;
            gmSixSample = gmRed.temp.gm;
        }
        check("六连全洗：每次 4 槽、槽槽不重、四 id 都是真词条、每次都与上一次不同（无保底纯随机）；共扣 6×1500=9000 玄晶",
            gmDupBad === 0 && gmSixOK === 6 && gmXj() === gx - 9000, gmSixOK + "/6 " + gmSixSample);

        /* —— 24.15 带锁洗：锁 1、2 槽，后两槽重掷且不撞锁住的 —— */
        const gmKeep = gmRed.temp.gm.split(",");
        gx = gmXj();
        gmOut = await cmd("guming xi 白露薄刀 1 2");
        const gmArr3 = gmRed.temp.gm.split(",");
        check("锁 1、2 槽洗骨：耗 1500 × 3 = 4500 玄晶；槽一、槽二原样不动，槽三、槽四重掷且与锁住的两条各不重复",
            gmXj() === gx - 4500 && gmArr3.length === 4 && gmArr3[0] === gmKeep[0] && gmArr3[1] === gmKeep[1] &&
            new Set(gmArr3).size === 4 && gmArr3.every(x => GM.BY_ID[x]) && gmOut.indexOf("耗玄晶 4500 枚") >= 0,
            gmArr3.join(","));

        /* —— 24.16 精炼退着洗：按当下 3 槽写回，第 4 槽截掉 —— */
        const gmK1 = gmRed.temp.gm.split(",")[0];
        gmRed.level_up(3); me.recount();
        gx = gmXj();
        gmOut = await cmd("guming xi 白露薄刀 1");
        const gmArrCut = gmRed.temp.gm.split(",");
        check("精炼 3 级时洗骨（锁槽一）：耗 1500 × 2 = 3000；只按当下 3 槽写回，第 4 槽截掉（temp.gm 只剩 3 个），槽一保留",
            GM.slots(gmRed) === 3 && gmRed.temp.gm.split(",").length === 3 && gmArrCut[0] === gmK1 &&
            new Set(gmArrCut).size === 3 && gmXj() === gx - 3000 && gmOut.indexOf("耗玄晶 3000 枚") >= 0,
            gmRed.temp.gm);
        gmRed.level_up(6); me.recount();
        check("精炼复回 6 后第 4 槽空着（按 3 槽写回时截掉的，回来是「未刻」）；再定铭第 4 槽就位并即刻生效",
            GM.slots(gmRed) === 4 && GM.list(gmRed)[3] === null, GM.ids(gmRed).join(","));

        /* —— 24.17 定铭补第 4 槽：挑一条当下没有的，按真实共鸣算实数 —— */
        const gmUsed = gmRed.temp.gm.split(",");
        const gmFree = GM.AFFIX.filter(a => gmUsed.indexOf(a.id) < 0)[0];
        const gmPreKey = me.query_prop(gmFree.key);
        gx = gmXj();
        gmOut = await cmd("guming ding 白露薄刀 4 " + gmFree.name);
        me.recount();
        const gmArrF = GM.list(gmRed), gmCntF = GM.clsCount(gmArrF);
        const gmMulF = GM.MUL[gmCntF[gmFree.cls]] || 1;
        const gmExpF = Math.round(GM.val(gmFree, 6) * gmMulF);
        check("定铭补第 4 槽（" + gmFree.name + "，耗 7500）：slot4 落位；其 " + gmFree.key + " 按同脉条数（" + gmCntF[gmFree.cls] + " 条 → ×" + gmMulF + "）实算 +" + gmExpF + "%",
            gmRed.temp.gm.split(",")[3] === gmFree.id && gmXj() === gx - 7500 &&
            Math.abs(me.query_prop(gmFree.key) - gmPreKey - gmExpF) < 0.01 && gmOut.indexOf(gmFree.line) >= 0,
            "Δ=" + (me.query_prop(gmFree.key) - gmPreKey) + " exp=" + gmExpF);

        /* —— 24.18 装备描述 / info / 未穿不计 —— */
        const gmDesc = gmRed.get_desc(me);
        const gmRS = GM.resLines(gmRed);
        check("装备描述追加「—— 骨铭 ——」段：四槽逐行 + 共鸣行（4 槽 3 脉必有同脉两条 → 至少一行共鸣）",
            gmDesc.indexOf("—— 骨铭 ——") >= 0 && gmDesc.indexOf("槽四") >= 0 && gmDesc.indexOf(gmFree.name) >= 0 &&
            gmRS.length >= 1 && gmDesc.indexOf(gmRS[0]) >= 0,
            gmRS.join(" "));
        const gmInfo = await cmd("info");
        check("info 接骨铭一行：「骨铭：已刻 4/… 槽　共鸣 … 处」",
            /骨铭：已刻 4\/\d+ 槽　共鸣 \d+ 处/.test(gmInfo), (gmInfo.match(/骨铭：[^（<\n]*/) || [""])[0]);
        const gmEqGj = me.query_prop("gj_per");
        const gmHasGj = (GM.propsOf(gmRed) || {}).gj_per || 0;
        me.unequip(gmRed); me.recount();
        const gmOffGj = me.query_prop("gj_per");
        me.equip(gmRed); me.recount();
        check("骨铭只认穿在身上的：脱下白露薄刀，攻击加成立刻少掉 " + gmHasGj + "%（归零），穿回即刻复原",
            Math.abs((gmEqGj - gmOffGj) - gmHasGj) < 0.01 && Math.abs(me.query_prop("gj_per") - gmEqGj) < 0.01,
            "Δ=" + (gmEqGj - gmOffGj) + " 铭=" + gmHasGj);

        /* —— 24.19 与器纹各占各的 temp 键；洗骨不动器纹；clone 随行 —— */
        if (!gmRed.temp) gmRed.temp = {};
        gmRed.temp.qiwen = "huixiang";
        await cmd("guming xi 白露薄刀");
        const gmQwKeep = gmRed.temp.qiwen === "huixiang";
        const gmClone = gmRed.clone(me);
        const gmCloneOK = !!gmClone && gmClone.temp && gmClone.temp.gm === gmRed.temp.gm && GM.slots(gmClone) === 4 &&
            JSON.stringify(GM.propsOf(gmClone)) === JSON.stringify(GM.propsOf(gmRed));
        delete gmRed.temp.qiwen;
        if (gmClone && gmClone.temp) delete gmClone.temp.qiwen;
        check("与器纹并存：洗骨只写 temp.gm，不碰 temp.qiwen（回响纹还在）；clone 出的新件连同骨铭与实数一并带着走",
            gmQwKeep && gmCloneOK, "qw=" + gmQwKeep + " clone=" + gmCloneOK);

        /* —— 24.20 被拒的子令不得多吐一句引擎的「什么？」 —— */
        const gmNoArgXi = await cmd("guming xi");
        const gmNoArgDing = await cmd("guming ding");
        const gmBadSub = await cmd("guming hehe");
        const gmNotHave = await cmd("guming xi 根本没有的刀");
        const gmNoise = [gmGreenXi, gmLockBad, gmDup, gmUnknown, gmNoSlot, gmPoorXi, gmPoorDing, gmLock4, gmNoArgXi, gmNoArgDing, gmBadSub, gmNotHave];
        check("被拒 / 缺参的子令只回自家一句，不夹带引擎的「什么？」（enter 不把 G.xi / G.ding 的 false 往外传）",
            gmNoise.every(t => t.indexOf("什么？") < 0) && gmNoArgXi.indexOf("要洗哪件装备") >= 0 && gmNoArgDing.indexOf("要定哪件装备") >= 0 &&
            gmBadSub.indexOf("骨铭只认子令") >= 0 && gmNotHave.indexOf("洗骨找不着") >= 0,
            gmNoise.filter(t => t.indexOf("什么？") >= 0).length + "/" + gmNoise.length + " 带噪声");

        /* —— 24.21 存档口径：temp.gm 是「逗号串的 id / -」，无对象 —— */
        const gmStr = gmRed.temp.gm || "";
        const gmPlain = typeof gmStr === "string" && gmStr.split(",").every(x => x === "-" || !!GM.BY_ID[x]) && gmStr.indexOf("{") < 0;
        check("存档口径：temp.gm 是逗号串的 id 或「-」（format_temp 存得下，无对象无数组），整串可原样还原成四槽",
            gmPlain && gmStr.split(",").length === 4, gmStr);

        /* 收尾：摘掉测试装备、原武器复位 */
        try { me.unequip(gmRed); } catch (e) { }
        try { if (gmOldW) me.equip(gmOldW); } catch (e) { }
        me.recount();
        me.hp = me.max_hp; me.mp = me.max_mp;
    }
    /* ---------- 25. v1.5 壶天二期·嫁接（横向：砧木 / 接穗 / 双全 / 田录；不增等级、不增武学、不增副本） ---------- */
    const H5 = WORLD.HUTIAN;
    {
        const h5Xj = () => { const o = me.find_obj_bypath("st/xuanjing"); return o ? o.count : 0; };
        const h5Ws = () => { const o = me.find_obj_bypath("st/wudaoshi"); return o ? o.count : 0; };
        const h5Seed = (id) => { const o = me.find_obj_bypath("seed/" + id); return o ? o.count : 0; };
        const h5Warp = (i, mins) => me.set_temp("ht_p" + i + "_t", Date.now() - Math.round(mins * 60000));
        const h5HasTitle = (name, type) => (me.titles || []).some(t => t.title === name && t.type === type);
        const h5TodayIn = (arr) => arr.indexOf(H5.todayId()) >= 0 ? H5.DIQI : 0;
        const h5Soil0 = H5.soil(me), h5Plots0 = H5.plots(me), h5Harv0 = H5.harv(me);
        for (let i = 0; i < 6; i++) H5.clearPlot(me, i);
        me.set_temp("ht_soil", 0); me.set_temp("ht_plots", 2);
        me.remove_temp("ht_graft"); me.remove_temp("ht_twin");
        me.add_obj("seed/zhuguo", 6); me.add_obj("seed/shiru", 1); me.add_obj("seed/qianji", 2); me.add_obj("seed/wangyou", 4);

        /* —— 25.1 载入结构：熟时 = 主 + 穗×0.5（各按本地壤力折扣后取半），照料 = 主回＋穗回 —— */
        check("v1.5 嫁接载入：GRAFT_TIME 0.5 / GRAFT_AT 0.25 / TWIN_XJ 2 / TWIN_TITLE_AT 5；薄壤朱果25＋忘忧草4→27 分；松壤朱果24＋牵机藤38→43 分；灵壤朱果22＋石乳芝48→46 分；宝壤玉髓稻9＋问心莲114→66 分；照料回数 1＋0=1 / 1＋1=2 / 1＋2=3 / 0＋3=3",
            H5.GRAFT_TIME === 0.5 && H5.GRAFT_AT === 0.25 && H5.TWIN_XJ === 2 && H5.TWIN_TITLE_AT === 5 &&
            H5.growMinsG(H5.byId("zhuguo"), 0, H5.byId("wangyou")) === 27 &&
            H5.growMinsG(H5.byId("zhuguo"), 1, H5.byId("qianji")) === 43 &&
            H5.growMinsG(H5.byId("zhuguo"), 2, H5.byId("shiru")) === 46 &&
            H5.growMinsG(H5.byId("yusui"), 4, H5.byId("wenxin")) === 66 &&
            H5.growMinsG(H5.byId("zhuguo"), 0, null) === 25 &&
            H5.careTotal(H5.byId("zhuguo"), H5.byId("wangyou")) === 1 &&
            H5.careTotal(H5.byId("zhuguo"), H5.byId("qianji")) === 2 &&
            H5.careTotal(H5.byId("zhuguo"), H5.byId("shiru")) === 3 &&
            H5.careTotal(H5.byId("yusui"), H5.byId("wenxin")) === 3 &&
            H5.careStep(H5.byId("zhuguo"), H5.byId("shiru"), 1).word === "疏果" &&
            H5.careStep(H5.byId("zhuguo"), H5.byId("shiru"), 2).word === "拭石" &&
            H5.careStep(H5.byId("zhuguo"), H5.byId("shiru"), 3).word === "覆苔" &&
            H5.careStep(H5.byId("yusui"), H5.byId("wenxin"), 1).word === "换水" &&
            H5.careStep(H5.byId("yusui"), H5.byId("wenxin"), 2).word === "洗心" &&
            H5.careStep(H5.byId("yusui"), H5.byId("wenxin"), 3).word === "叩莲",
            "27/43/46/66=" + H5.growMinsG(H5.byId("zhuguo"), 0, H5.byId("wangyou")) + "/" + H5.growMinsG(H5.byId("zhuguo"), 1, H5.byId("qianji")) + "/" + H5.growMinsG(H5.byId("zhuguo"), 2, H5.byId("shiru")) + "/" + H5.growMinsG(H5.byId("yusui"), 4, H5.byId("wenxin")));

        /* —— 25.2 空地无可接；刚播下就接还嫩 —— */
        await cmd("hutian zhong 1 九转朱果");
        const h5Wy0 = h5Seed("wangyou");
        const h5Empty = await cmd("hutian jia 2 石乳芝");
        const h5Young = await cmd("hutian jia 1 忘忧草");
        check("空地块嫁接被拒「没有砧木可接」；刚播下就接被拒「砧木还嫩」（九转朱果须播种后 6 分 15 秒＝熟时四分之一），忘忧草籽一粒不扣",
            h5Empty.indexOf("没有砧木可接") >= 0 && h5Young.indexOf("砧木还嫩") >= 0 && h5Young.indexOf("6 分 15 秒") >= 0 && h5Seed("wangyou") === h5Wy0,
            "empty=" + h5Empty.slice(0, 30) + " wyΔ=" + (h5Seed("wangyou") - h5Wy0));

        /* —— 25.3 同一味 / 壤力不够 / 身上没这味籽 —— */
        const h5Sr0 = h5Seed("shiru");
        const h5Same = await cmd("hutian jia 1 九转朱果");
        const h5SoilLow = await cmd("hutian jia 1 石乳芝");
        const h5NoSeed = await cmd("hutian jia 1 玉髓稻");
        check("接穗三门拒：同一味（九转朱果接九转朱果）／壤力不够（石乳芝须灵壤，此地薄壤）／身上没籽（玉髓稻），三样都不落进地里",
            h5Same.indexOf("同一味接不成") >= 0 && h5SoilLow.indexOf("只肯在灵壤以上长") >= 0 && h5SoilLow.indexOf("须壤力 2") >= 0 &&
            h5NoSeed.indexOf("你身上没有玉髓稻籽") >= 0 && me.query_temp("ht_p0_g", null) === null && h5Seed("shiru") === h5Sr0,
            "g=" + me.query_temp("ht_p0_g", null));

        /* —— 25.4 抽节后接活：九转朱果 ⊕ 忘忧草（薄壤） —— */
        h5Warp(0, 6.4);
        const h5Jia1 = await cmd("hutian jia 1 忘忧草");
        const st51 = H5.stateOf(me, 0);
        check("抽节后嫁接成功（hutian jia 1 忘忧草）：耗 1 粒忘忧草籽，ht_p0_g = \"wangyou\"（字符串），熟时 27 分（25＋4 的一半）、照料 1 回（砧木 1 ＋ 接穗 0）；输出写明接活与两份账",
            me.query_temp("ht_p0_g", null) === "wangyou" && h5Seed("wangyou") === h5Wy0 - 1 &&
            st51.growMs === 27 * 60000 && st51.care === 1 && st51.g && st51.g.id === "wangyou" &&
            h5Jia1.indexOf("接活了") >= 0 && h5Jia1.indexOf("27 分") >= 0 && h5Jia1.indexOf("1 回（砧木 1 回 ＋ 接穗 0 回）") >= 0,
            "grow=" + (st51 && st51.growMs / 60000) + " care=" + (st51 && st51.care));
        const h5Twice = await cmd("hutian jia 1 牵机藤");
        check("一株只接一穗：已接过再想接（牵机藤）被拒「一株只接一穗」，籽不动、接穗不变",
            h5Twice.indexOf("一株只接一穗") >= 0 && me.query_temp("ht_p0_g", null) === "wangyou" && h5Seed("qianji") === 2, h5Twice.slice(0, 46));

        /* —— 25.5 面板显示嫁接株 —— */
        const h5Panel = await cmd("hutian");
        check("hutian 面板把嫁接株写成「九转朱果 ⊕ 忘忧草 · 生长中 …（照料 0/1）」，另有「嫁接」「双全」「田录」三行与 jia 用法",
            h5Panel.indexOf("九转朱果 ⊕ 忘忧草") >= 0 && h5Panel.indexOf("（照料 0/1）") >= 0 &&
            h5Panel.indexOf("嫁接：") >= 0 && h5Panel.indexOf("双全：") >= 0 && h5Panel.indexOf("嫁接收成 0 次 · 双全 0 次") >= 0 &&
            h5Panel.indexOf("jia <地块> <接穗> 嫁接") >= 0,
            (h5Panel.match(/第 1 块〕[^\n]{0,40}[^\n]*/) || [""])[0].slice(0, 90));

        /* —— 25.6 照料门槛按嫁接后的总熟时与总回数摊：27 分 × 1/2 = 13 分 30 秒 —— */
        h5Warp(0, 6.6);
        const h5CareEarly = await cmd("hutian shui 1");
        check("刚接活时照料被拒：第 1 回照料要在播种后 13 分 30 秒（27 分 ÷ 2）才做得",
            h5CareEarly.indexOf("13 分 30 秒") >= 0, h5CareEarly.slice(0, 80));
        h5Warp(0, 13.7);
        const h5Care1 = await cmd("hutian shui 1");
        const h5CareFull = await cmd("hutian shui 1");
        check("13 分 42 秒：第 1 回照料走砧木的手艺——「砧木九转朱果『疏果』」（照料 1/1）；再 shui 被拒「已经照料足了（1/1）」",
            h5Care1.indexOf("砧木九转朱果「疏果」") >= 0 && h5Care1.indexOf("（照料 1/1）") >= 0 && me.query_temp("ht_p0_c", 0) === 1 &&
            h5CareFull.indexOf("已经照料足了（1/1）") >= 0, h5Care1.slice(0, 70));

        /* —— 25.7 熟透收成：两味并收 + 双全 + 接木手 —— */
        h5Warp(0, 27.2);
        const h5Xj0 = h5Xj(), h5Ws0 = h5Ws();
        const h5Dq1 = h5TodayIn(["zhuguo", "wangyou"]);
        const h5Cut1 = await cmd("hutian shou 1");
        check("收嫁接株（双全）：玄晶 ×" + (11 + h5Dq1) + "（朱果 8 ＋ 忘忧草 1 ＋ 双全 2 ＋ 地气 " + h5Dq1 + "）；田录 ht_graft 0→1、ht_twin 0→1，赐号「接木手」，地清空、接穗位一并清掉",
            h5Xj() - h5Xj0 === 11 + h5Dq1 && h5Ws() - h5Ws0 === 0 &&
            H5.graftCnt(me) === 1 && H5.twinCnt(me) === 1 && h5HasTitle("接木手", "hutian_graft") &&
            me.query_temp("ht_p0_s", null) === null && me.query_temp("ht_p0_g", null) === null &&
            h5Cut1.indexOf("嫁接株（砧木九转朱果 ⊕ 接穗忘忧草）") >= 0 && h5Cut1.indexOf("双全：两套照料都做足了，另得玄晶 ×2") >= 0 &&
            h5Cut1.indexOf("并蒂同收") >= 0 && h5Cut1.indexOf("接木手") >= 0,
            "xjΔ=" + (h5Xj() - h5Xj0) + " dq=" + h5Dq1);

        /* —— 25.8 照料一回没做：只有两味各自的底档，不算双全 —— */
        await cmd("hutian zhong 1 九转朱果");
        h5Warp(0, 6.5);
        await cmd("hutian jia 1 忘忧草");
        h5Warp(0, 27.3);
        const h5Xj1 = h5Xj(), h5Ws1 = h5Ws();
        const h5Dq2 = h5TodayIn(["zhuguo", "wangyou"]);
        const h5Cut2 = await cmd("hutian shou 1");
        check("照料 0/1 就收：朱果未疏只结 3 玄晶、忘忧草 1，无 +2，不双全（输出无「双全」）；玄晶共 +" + (4 + h5Dq2) + "，ht_twin 不涨、ht_graft 2",
            h5Xj() - h5Xj1 === 4 + h5Dq2 && h5Ws() - h5Ws1 === 0 &&
            H5.graftCnt(me) === 2 && H5.twinCnt(me) === 1 &&
            h5Cut2.indexOf("嫁接株（砧木九转朱果 ⊕ 接穗忘忧草）") >= 0 && h5Cut2.indexOf("双全") < 0,
            "xjΔ=" + (h5Xj() - h5Xj1));

        /* —— 25.9 没接穗的地走旧路：玉髓稻单株 —— */
        me.add_obj("seed/yusui", 1);
        await cmd("hutian zhong 2 玉髓稻");
        const st59 = H5.stateOf(me, 1);
        h5Warp(1, 12.2);
        const h5Xj2 = h5Xj();
        const h5Dq3 = h5TodayIn(["yusui"]);
        const h5Cut3 = await cmd("hutian shou 2");
        check("单株旧路一字未改：玉髓稻（薄壤）熟时仍 12 分、不必照料（care 0、g null）；收得玄晶 ×" + (2 + h5Dq3) + " ＋ 修为 2%（输出无「嫁接株」三字）",
            st59.growMs === 12 * 60000 && st59.care === 0 && st59.g === null &&
            h5Xj() - h5Xj2 === 2 + h5Dq3 && h5Cut3.indexOf("嫁接株") < 0 && h5Cut3.indexOf("修为 ") >= 0,
            "grow=" + (st59 && st59.growMs / 60000) + " xjΔ=" + (h5Xj() - h5Xj2));

        /* —— 25.10 嫁接株枯了：照旧只收一把碎叶 —— */
        me.add_obj("seed/zhuguo", 1);
        await cmd("hutian zhong 1 九转朱果");
        h5Warp(0, 6.5);
        await cmd("hutian jia 1 忘忧草");
        h5Warp(0, 27 + 240 + 3);
        const h5Xj3 = h5Xj(), h5G3 = H5.graftCnt(me);
        const h5Dead = await cmd("hutian shou 1");
        check("嫁接株过了过熟宽限（朱果宽限 240 分）照旧枯死：只收一把碎叶，玄晶不涨、田录不计、地清空（接穗位一并清掉）",
            h5Dead.indexOf("过了时辰") >= 0 && h5Xj() === h5Xj3 && H5.graftCnt(me) === h5G3 &&
            me.query_temp("ht_p0_s", null) === null && me.query_temp("ht_p0_g", null) === null,
            h5Dead.slice(0, 46));

        /* —— 25.11 玉髓稻（0 回）⊕ 问心莲（宝品 · 3 回）在宝壤：三回全是接穗的手艺 —— */
        me.set_temp("ht_soil", 4);
        me.add_obj("seed/wenxin", 1); me.add_obj("seed/yusui", 1);
        await cmd("hutian zhong 1 玉髓稻");
        h5Warp(0, 2.5);
        const h5Jia11 = await cmd("hutian jia 1 问心莲");
        const st511 = H5.stateOf(me, 0);
        check("宝壤上「玉髓稻 ⊕ 问心莲」：熟时 9 ＋ 114÷2 = 66 分、照料 3 回全是接穗的（玉髓稻 0 回）；hutian jia 1 问心莲接活",
            h5Jia11.indexOf("接活了") >= 0 && h5Jia11.indexOf("1 时 6 分") >= 0 && st511.growMs === 66 * 60000 && st511.care === 3 && st511.g && st511.g.id === "wenxin",
            "grow=" + (st511 && st511.growMs / 60000));
        h5Warp(0, 16.6);
        const h5C1 = await cmd("hutian shui 1");
        h5Warp(0, 33.2);
        const h5C2 = await cmd("hutian shui 1");
        h5Warp(0, 50);
        const h5C3 = await cmd("hutian shui 1");
        check("第 1 / 2 / 3 回（16 分 30 秒 / 33 分 / 49 分 30 秒）全是接穗问心莲的手段：换水 → 洗心 → 叩莲（照料 1/3 → 2/3 → 3/3）",
            h5C1.indexOf("接穗问心莲「换水」") >= 0 && h5C1.indexOf("（照料 1/3）") >= 0 &&
            h5C2.indexOf("接穗问心莲「洗心」") >= 0 && h5C2.indexOf("（照料 2/3）") >= 0 &&
            h5C3.indexOf("接穗问心莲「叩莲」") >= 0 && h5C3.indexOf("（照料 3/3）") >= 0,
            h5C3.slice(0, 70));
        h5Warp(0, 66.3);
        const h5Xj4 = h5Xj(), h5Ws4 = h5Ws();
        const h5Dq4 = h5TodayIn(["yusui", "wenxin"]);
        const h5ExpNeed = Math.round(WORLD.BAL.expNeed(me.level || 0) * 0.02);
        const h5Cut11 = await cmd("hutian shou 1");
        check("收「玉髓稻 ⊕ 问心莲」：玄晶 ×" + (4 + h5Dq4) + "（稻 2 ＋ 双全 2 ＋ 地气 " + h5Dq4 + "）＋ 悟道石 ×2（问心莲 3 回）＋ 修为 " + h5ExpNeed,
            h5Xj() - h5Xj4 === 4 + h5Dq4 && h5Ws() - h5Ws4 === 2 && h5Cut11.indexOf("修为 " + h5ExpNeed) >= 0 && h5Cut11.indexOf("双全") >= 0,
            "xjΔ=" + (h5Xj() - h5Xj4) + " wsΔ=" + (h5Ws() - h5Ws4));

        /* —— 25.12 牵机藤当接穗（松壤）：借邻照样生效 —— */
        me.set_temp("ht_soil", 1);
        me.add_obj("seed/yusui", 1);
        await cmd("hutian zhong 1 九转朱果");
        await cmd("hutian zhong 2 玉髓稻");
        h5Warp(1, 12);
        h5Warp(0, 6.4);
        const h5Jia12 = await cmd("hutian jia 1 牵机藤");
        const st512 = H5.stateOf(me, 0);
        check("松壤上「九转朱果 ⊕ 牵机藤」：熟时 24 ＋ 38÷2 = 43 分、照料 2 回（疏果 → 引藤）；接活",
            h5Jia12.indexOf("接活了") >= 0 && st512.growMs === 43 * 60000 && st512.care === 2 && st512.g && st512.g.id === "qianji",
            "grow=" + (st512 && st512.growMs / 60000));
        h5Warp(0, 14.5);
        const h5D1 = await cmd("hutian shui 1");
        h5Warp(0, 29);
        const h5D2 = await cmd("hutian shui 1");
        h5Warp(0, 43.3);
        const st512b = H5.stateOf(me, 1);
        const h5Xj5 = h5Xj(), h5Ws5 = h5Ws();
        const h5Dq5 = h5TodayIn(["zhuguo", "qianji"]);
        const h5Cut12 = await cmd("hutian shou 1");
        check("第 1 回「砧木九转朱果『疏果』」、第 2 回「接穗牵机藤『引藤』」；收时邻地玉髓稻已熟待收 → 接穗牵机藤借邻 +6：玄晶 ×" + (26 + h5Dq5) + "（朱果 8 ＋ 牵机藤 10＋6 ＋ 双全 2 ＋ 地气 " + h5Dq5 + "），出借邻文案",
            h5D1.indexOf("砧木九转朱果「疏果」") >= 0 && h5D2.indexOf("接穗牵机藤「引藤」") >= 0 &&
            st512b && st512b.st === "ripe" && h5Xj() - h5Xj5 === 26 + h5Dq5 && h5Ws() - h5Ws5 === 0 &&
            h5Cut12.indexOf("藤丝顺着风搭到邻株上") >= 0 && h5Cut12.indexOf("嫁接株（砧木九转朱果 ⊕ 接穗牵机藤）") >= 0,
            "xjΔ=" + (h5Xj() - h5Xj5) + " nb=" + (st512b && st512b.st));
        await cmd("hutian qing 2");

        /* —— 25.13 双全满 5 度 → 并蒂翁 —— */
        me.set_temp("ht_soil", 0);
        me.set_temp("ht_twin", 4); me.set_temp("ht_graft", 4);
        await cmd("hutian zhong 1 九转朱果");
        h5Warp(0, 6.4);
        const h5Jia13 = await cmd("hutian jia 1 忘忧草");
        const st513 = H5.stateOf(me, 0);
        check("忘忧草（0 回）当接穗「九转朱果 ⊕ 忘忧草」：熟时 25 ＋ 4÷2 = 27 分、照料仍 1 回（砧木的疏果）",
            h5Jia13.indexOf("接活了") >= 0 && st513.growMs === 27 * 60000 && st513.care === 1, "grow=" + (st513 && st513.growMs / 60000));
        h5Warp(0, 13.7);
        const h5E1 = await cmd("hutian shui 1");
        h5Warp(0, 27.2);
        const h5Xj6 = h5Xj();
        const h5Dq6 = h5TodayIn(["zhuguo", "wangyou"]);
        const h5Cut13 = await cmd("hutian shou 1");
        check("收「九转朱果 ⊕ 忘忧草」：玄晶 ×" + (11 + h5Dq6) + "（朱果 8 ＋ 忘忧草 1 ＋ 双全 2 ＋ 地气 " + h5Dq6 + "）；双全第 5 度 → 赐号「并蒂翁」，ht_twin 5、ht_graft 5",
            h5E1.indexOf("砧木九转朱果「疏果」") >= 0 && h5Xj() - h5Xj6 === 11 + h5Dq6 &&
            H5.twinCnt(me) === 5 && H5.graftCnt(me) === 5 && h5HasTitle("并蒂翁", "hutian_twin") && h5Cut13.indexOf("并蒂翁") >= 0,
            "xjΔ=" + (h5Xj() - h5Xj6) + " twin=" + H5.twinCnt(me));

        /* —— 25.14 面板田录计数 —— */
        const h5Panel2 = await cmd("hutian");
        check("终局面板田录：嫁接收成 5 次 · 双全 5 次",
            h5Panel2.indexOf("嫁接收成 5 次 · 双全 5 次") >= 0,
            (h5Panel2.match(/嫁接收成[^<]*/) || [""])[0]);

        /* —— 25.15 被拒 / 缺参的嫁接手不带引擎的「什么？」 —— */
        me.add_obj("seed/zhuguo", 1); me.add_obj("seed/yusui", 1);
        await cmd("hutian zhong 1 九转朱果");
        const h5Bad1 = await cmd("hutian jia");
        const h5Bad2 = await cmd("hutian jia 1");
        const h5Bad3 = await cmd("hutian jia 9 石乳芝");
        const h5Bad4 = await cmd("hutian jia 1 龙肝凤髓");
        const h5Bad5 = await cmd("hutian jie 1 玉髓稻");
        const h5Noise = [h5Empty, h5Young, h5Same, h5SoilLow, h5NoSeed, h5Twice, h5CareEarly, h5Bad1, h5Bad2, h5Bad3, h5Bad4, h5Bad5];
        check("被拒 / 缺参的嫁接手只回自家一句，不夹带引擎的「什么？」；别名 jie 照认（还嫩时走同一道门槛）",
            h5Noise.every(t => t.indexOf("什么？") < 0) && h5Bad1.indexOf("用法：hutian jia") >= 0 && h5Bad2.indexOf("用法：hutian jia") >= 0 &&
            h5Bad3.indexOf("你只有 2 块地") >= 0 && h5Bad4.indexOf("这味接穗") >= 0 && h5Bad5.indexOf("砧木还嫩") >= 0,
            h5Noise.filter(t => t.indexOf("什么？") >= 0).length + "/" + h5Noise.length + " 带噪声");

        /* —— 25.16 收尾：清地、复原壶天旧账 —— */
        for (let i = 0; i < 6; i++) H5.clearPlot(me, i);
        me.set_temp("ht_soil", h5Soil0); me.set_temp("ht_plots", h5Plots0);
        me.set_temp("ht_harv", h5Harv0);
        me.remove_temp("ht_graft"); me.remove_temp("ht_twin");
        me.hp = me.max_hp; me.mp = me.max_mp;
    }
    /* ---------- 26. v1.6 同行卷（横向：中段九处可选组队 · 同行录 · 同契 · 里程；不增等级、不增武学、不增副本） ---------- */
    const TX = WORLD.TONGXING;
    {
        const txNine = ["duxu", "kunwu", "juntian", "guixu", "daye", "changye", "tianlv", "wuyiguan", "wangji"];
        const txXj = () => { const o = me.find_obj_bypath("st/xuanjing"); return o ? o.count : 0; };
        const txWs = () => { const o = me.find_obj_bypath("st/wudaoshi"); return o ? o.count : 0; };
        const txHasTitle = (name, type) => (me.titles || []).some(t => t.title === name && t.type === type);
        const txFb0 = me.query_temp("fb", 0);
        const txDaily0 = WORLD.TASKS.find(t => t.id === "daily");
        /* 前几卷起角色一直留在雾吞竹林的连珠试验场里（那一处副本没出来）；先把人带出来，再从正门走 */
        if (me.environment && me.environment.is_fb && me.environment.is_fb()) { await cmd("cr over"); await sleep(200); }

        /* 26.1 区域标注与唯一出口：九处 multi_opt 可组队，三处 is_multi 照旧，杂处不可 */
        const txAreas = txNine.map(id => AREA.Get_FB(id));
        check("26.1 九处中段副本：multi_opt ✅ · is_diffi ✅ · 非 is_multi · can_team() 为真；is_multi 三处仍可组队；普通副本不可；同契玄晶按序号 350→510",
            txAreas.every(a => a && a.multi_opt && a.is_diffi && !a.is_multi && a.can_team() === true) &&
            ["suoyaota", "wending", "taixu"].every(id => { const a = AREA.Get_FB(id); return a.is_multi && a.can_team() === true && !a.multi_opt; }) &&
            AREA.Get_FB("zhulin").can_team() === false && AREA.Get_FB("xuhai").can_team() === false &&
            JSON.stringify(txAreas.map(a => TX.bonus(a))) === JSON.stringify([350, 370, 390, 410, 430, 450, 470, 490, 510]),
            txAreas.map(a => a.name + ":" + TX.bonus(a)).join(" "));

        /* 26.2 除墟令：multi_opt 照旧入池（不是 is_multi），三处组队副本仍不入池 */
        me.set_temp("fb", 48);
        const txPool = txDaily0.pool(me).map(a => a.id);
        check("26.2 除墟令池：九处 multi_opt 全在池内，suoyaota / wending / taixu 不在池内（pool 仍只滤 is_multi）",
            txNine.every(id => txPool.indexOf(id) >= 0) && ["suoyaota", "wending", "taixu"].every(id => txPool.indexOf(id) < 0),
            "池 " + txPool.length + " 处，含九处 " + txNine.filter(id => txPool.indexOf(id) >= 0).length + "/9");

        /* 26.3 江湖面板 fb 详情：diffs 第三位亮起 + reward 追一行同行通道（未领） */
        const txJh = WORLD.COMMANDS["jh"];
        if (txJh && !txJh.fbs) txJh.getAllMaps();
        const txIdx = txJh.fbs.findIndex(a => a.id === "duxu");
        const txD1 = await cmd("jh fb " + txIdx);
        check("26.3 jh fb 渡虚台：diffs=[1,1,1]，reward 末尾追加「同行通道（组队进入）…玄晶 ×350…悟道石 ×1（你：未领）…累计同行 0 次」",
            txD1.indexOf('"diffs":[1,1,1]') >= 0 && txD1.indexOf("同行通道（组队进入）") >= 0 && txD1.indexOf("玄晶 ×350") >= 0 &&
            txD1.indexOf("你：未领") >= 0 && txD1.indexOf("累计同行 0 次") >= 0 && txD1.indexOf("什么？") < 0,
            txD1.slice(txD1.indexOf("同行通道")).slice(0, 80));

        /* 26.4 入口门槛：无队被拒；带人走普通副本的组队通道被拒 */
        const txNoTeam = await cmd("cr duxu 2 0");
        const txMate = { id: "sim-mate-" + (Date.now() % 100000), name: "柳照邻", is_player: true, send: function () { }, query_temp: function () { return 0; }, add_obj: function () { }, add_exp: function () { } };
        const txTeam = [me, txMate]; txTeam.id = "sim-team-" + (Date.now() % 100000); txTeam.alloc = 0;
        me.team = txTeam; txMate.team = txTeam;
        const txZhulin = await cmd("cr zhulin 2 0");
        check("26.4 门槛：无队 cr duxu 2 0 → 「你没有组队无法进入组队模式」；有队 cr zhulin 2 0 → 「雾吞竹林没有组队模式」（不是 multi_opt 不能走组队通道）",
            txNoTeam.indexOf("没有组队无法进入组队模式") >= 0 && txZhulin.indexOf("没有组队模式") >= 0 && me.environment && !me.environment.is_fb(),
            txNoTeam.replace(/\n/g, " ").slice(0, 60) + " ｜ " + txZhulin.replace(/\n/g, " ").slice(0, 60));

        /* 26.5 二人同行渡虚台：计一笔 + 同契（玄晶 350 / 悟道石 1 / 同契辞）+ 组队首杀登记 */
        const txXj0 = txXj(), txWs0 = txWs();
        const txR1 = await walkFB("duxu", 2);
        const txXj1 = txXj(), txWs1 = txWs();
        const txFirstK = WORLD.DATA.query_temp("fb_first_24_2");
        check("26.5 二人同行渡虚台（diff 2，100%）：tx_cnt=1、tx_23=1、玄晶 +350、悟道石 +1，回显同行录 / 同契辞 / 礼单",
            txR1.ok && txR1.out.indexOf("同行录：与同行的人一同走完了「渡虚台」") >= 0 && txR1.out.indexOf("同契 · 渡虚台") >= 0 &&
            txR1.out.indexOf("渡虚台的石壁上") >= 0 && txR1.out.indexOf("同契之礼：玄晶 ×350、悟道石 ×1") >= 0 &&
            TX.cnt(me) === 1 && TX.got(me, AREA.Get_FB("duxu")) === true && (txXj1 - txXj0) === 350 && (txWs1 - txWs0) === 1,
            "cnt=" + TX.cnt(me) + " xj+" + (txXj1 - txXj0) + " ws+" + (txWs1 - txWs0) + " killed=" + txR1.killed);
        check("26.5b 组队首杀补记：中段副本组队通道 100% 通关也过 fb_first_check → fb_first_24_2 已记（含队名）且出全服传闻，队友收到首杀回执，单人称号不赐",
            !!txFirstK && String(txFirstK).indexOf("柳照邻") >= 0 && txR1.out.indexOf("首次通过了渡虚台(组队)") >= 0 &&
            txR1.out.indexOf("恭喜你完成副本渡虚台(组队)的首杀") >= 0 && !txHasTitle("渡虚", "fb_23"),
            "fb_first_24_2=" + txFirstK);

        /* 26.6 再走一遍：同契只发一次，同行次数照计，首杀不重报 */
        const txXj2a = txXj(), txWs2a = txWs();
        const txR2 = await walkFB("duxu", 2);
        check("26.6 再同行一次渡虚台：tx_cnt=2，同契不再发（玄晶 / 悟道石 零增、无第二句同契辞、无重报首杀）",
            txR2.ok && TX.cnt(me) === 2 && (txXj() - txXj2a) === 0 && (txWs() - txWs2a) === 0 &&
            txR2.out.indexOf("同契 · 渡虚台") < 0 && txR2.out.indexOf("首次通过了") < 0 && txR2.out.indexOf("累计同行 2 次") >= 0,
            "cnt=" + TX.cnt(me) + " xj+" + (txXj() - txXj2a));

        /* 26.7 团队只有自己（单人队）：可走组队通道但不计同行、不发同契 */
        me.team = [me]; me.team.id = "sim-solo-team-" + (Date.now() % 100000); me.team.alloc = 0;
        const txSoloR = await walkFB("kunwu", 2);
        check("26.7 单人队走昆吾山同行通道：队里真人 1 名 → 不计同行、不发同契（tx_cnt 仍 2、tx_25 未领）",
            txSoloR.ok && TX.cnt(me) === 2 && !TX.got(me, AREA.Get_FB("kunwu")) && txSoloR.out.indexOf("同行录：与同行的人") < 0 && txSoloR.out.indexOf("同契 · 昆吾山") < 0,
            "cnt=" + TX.cnt(me) + " got25=" + TX.got(me, AREA.Get_FB("kunwu")) + " killed=" + txSoloR.killed);

        /* 26.8 面板与指令 */
        const txP = await cmd("tongxing");
        const txP1 = await cmd("tongxing 渡虚台");
        const txPBad = await cmd("tongxing 没有这处");
        check("26.8 tongxing 面板：已同行 2 次 / 下一程「同行客」差 8 次 / 九处同契（已领 1/9）/ 渡虚台已领 · 昆吾山未领 / 名号与走法俱全",
            txP.indexOf("—— 同行录 ——") >= 0 && txP.indexOf("已同行 2 次") >= 0 && txP.indexOf("下一程：「同行客」（同行 10 次，还差 8 次）") >= 0 &&
            txP.indexOf("九处同契（已领 1/9）") >= 0 && /渡虚台<\/wht>　同契玄晶 350 ＋ 悟道石 1　<hig>已领<\/hig>/.test(txP) &&
            /昆吾山<\/wht>　同契玄晶 370 ＋ 悟道石 1　<hik>未领<\/hik>/.test(txP) && txP.indexOf("同行 10 次「同行客」") >= 0 && txP.indexOf("同行 30 次「并肩人」") >= 0 &&
            txP.indexOf("cr <副本 id> 2 0") >= 0 && txP.indexOf("什么？") < 0, txP.split("\n").slice(3, 6).join(" ｜ "));
        check("26.8b tongxing 子参：单问一处给同契辞与走法；问不存在的一处列出九处名，不夹带「什么？」",
            txP1.indexOf("同契 · 渡虚台") >= 0 && txP1.indexOf("已领") >= 0 && txP1.indexOf("渡虚台的石壁上") >= 0 && txP1.indexOf("cr duxu 2 0") >= 0 &&
            txPBad.indexOf("九处可选组队副本") >= 0 && [txP, txP1, txPBad].every(t => t.indexOf("什么？") < 0),
            txP1.split("\n").slice(0, 2).join(" ｜ "));
        const txInfo = await cmd("info");
        check("26.8c info 面接同行录一行（同行 2 次）", txInfo.indexOf("同行录：同行 2 次（tongxing 查看）") >= 0, "");

        /* 26.9 里程：第 10 次 → 同行客；第 30 次 → 并肩人；过点不重发 */
        me.set_temp("tx_cnt", 9);
        const txM10 = TX.onClear(me, AREA.Get_FB("duxu"), 2);
        const txOk10 = txHasTitle("同行客", "tongxing_ke");
        me.set_temp("tx_cnt", 29);
        const txM30 = TX.onClear(me, AREA.Get_FB("duxu"), 2);
        const txOk30 = txHasTitle("并肩人", "tongxing_bing");
        const txOver = TX.onClear(me, AREA.Get_FB("duxu"), 2);
        const txTitleCnt = (me.titles || []).filter(t => t.type === "tongxing_bing").length;
        check("26.9 里程：同行 10 次赐称号「同行客」、30 次赐「并肩人」（按 type 幂等，过点不重发，31 次不再动），同契已领时只计次不发礼",
            txM10 && txOk10 && txM30 && txOk30 && txOver && txTitleCnt === 1 && TX.cnt(me) === 31,
            "tx_cnt=" + TX.cnt(me) + " 并肩人×" + txTitleCnt);
        const txPFull = await cmd("tongxing");
        check("26.9b 里程届满后的面板：已同行 31 次 → 「里程已满：同行客 · 并肩人」",
            txPFull.indexOf("已同行 31 次　里程已满：同行客 · 并肩人") >= 0, "");

        /* 26.10 收尾：散队、清同行录旧账、复原解锁与称号 */
        me.team = null; txMate.team = null;
        me.remove_temp("tx_cnt");
        for (const id of txNine) { const a = AREA.Get_FB(id); me.remove_temp("tx_" + a.fb_index); }
        me.titles = (me.titles || []).filter(t => t.type !== "tongxing_ke" && t.type !== "tongxing_bing");
        me.set_temp("fb", txFb0);
        check("26.10 收尾：temp 只剩数字 / 字符串（tx_cnt 为数字，tx_<序号> 为 0/1），无对象存档",
            typeof TX.cnt(me) === "number", "tx_cnt 已清；fb 复原为 " + me.query_temp("fb", 0));
        me.hp = me.max_hp; me.mp = me.max_mp;
    }
    /* 收尾：出本、散桩 */
    if (dummy) { dummy.hp = 0; try { dummy.die(me); } catch (e) { } }
    try { me.end_fight(); } catch (e) { }
    me.fight_type = 0; me.enemy = [];
    await cmd("cr over"); await sleep(150);
    for (const k of ["lz_prev", "lz_prev_at", "lz_zhu"]) me.remove_temp(k);

    /* ---------- 汇总 ---------- */
    const pass = results.filter(r => r.ok).length;
    log("");
    log("【汇总】" + pass + "/" + results.length + " 项通过" + (pass === results.length ? " —— v1.6 实机闭环成立（含长线系统、试道碑、招式连珠、器物之纹、师门香火、壶天灵田与嫁接、骨铭词条、同行录）。" : "，存在失败项。"));
    if (pass !== results.length) {
        log("失败项：" + results.filter(r => !r.ok).map(r => r.name).join("；"));
        process.exitCode = 1;
    }
})().catch(e => { console.error("SIM ERROR", e); process.exitCode = 1; }).finally(async () => {
    setTimeout(async () => {
        try { __CONFIG.DB.close && __CONFIG.DB.close(); } catch (e) { }
        try { if (fs.existsSync(BAK)) fs.copyFileSync(BAK, DBFILE); } catch (e) { }
        process.exit(process.exitCode || 0);
    }, 300);
});