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

    /* ---------- 汇总 ---------- */
    const pass = results.filter(r => r.ok).length;
    log("");
    log("【汇总】" + pass + "/" + results.length + " 项通过" + (pass === results.length ? " —— v0.7 实机闭环成立。" : "，存在失败项。"));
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