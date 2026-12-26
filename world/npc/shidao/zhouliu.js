/* 试道碑·百兵碑 —— 道影·周流客（百家）。百兵轮转：随失血依次转剑、刀、枪、索四相，每转一相夺你一分势。 */
this.inherits(MONSTER);
this.set({
    name: "道影·周流客", gender: 1, score: 0,
    desc: "碑上那些刀剑枪索的浅印一层叠着一层，最后竟叠出了一个人形。他走起路来不疾不徐，空着两只手，可你能看见他腰侧、背后、袖口里都鼓着一截东西——那不是兵器，是「用过兵器的手感」，正轮流换着班。"
});
WORLD.XZ.monster(this, 300, "normal");

this.PHASES = [
    { id: "xz_sd_xiang1", name: "剑相", prop: { gj_per: 10, mz_per: 10 }, desc: "剑相：直来直往，伤害 +10%、命中 +10%" },
    { id: "xz_sd_xiang2", name: "刀相", prop: { bj_per: 25, add_bjsh_per: 30 }, desc: "刀相：刀走偏锋，暴击 +25%、暴伤 +30%" },
    { id: "xz_sd_xiang3", name: "枪相", prop: { gjsd_per: 25, mz_per: 20 }, desc: "枪相：一线穿喉，攻速 +25%、命中 +20%" },
    { id: "xz_sd_xiang4", name: "索相", prop: { ds_per: 30, fy_per: 15 }, desc: "索相：缠缚游斗，闪避 +30%、防御 +15%" }
];

this.init_trial = function (lv) {
    this.trial_id = "zhouliu";
    this.trial_lv = lv = Math.max(1, lv || 300);
    this.score = 0;
    this.xiang_i = 0;
    WORLD.XZ.monster(this, lv, "normal", { hp_mul: 5.8, gj_mul: 1.08, ds_mul: 1.06 });
    this.skills = {};
    this.skill_map(
        ["force", lv], ["parry", lv], ["throwing", lv], ["staff", lv], ["blade", lv],
        ["wanxiang_xingluo_qi", lv, "throwing"], ["doubing_huitian_qiang", lv, "staff"],
        ["zhaoye_fenguang_dao", lv, "blade"], ["kouzhong_yangqi_pian", lv, "force"],
        ["zhaodan_jianxin_jing", lv, "parry"]
    );
    this.recount();
    const p0 = this.PHASES[0];
    WORLD.XZ.buff(this, p0.id, p0.name, 999999, p0.prop, p0.desc);
    this.hp = this.max_hp; this.mp = this.max_mp;
    this.send_room("<hir>周流客两袖一振，先摆出剑架的起手，脚步却踩的是刀家的斜步——你一时竟分不清他下一招出自哪一家。</hir>");
};

/* 失血 80% / 60% / 40% 依次转入 刀 / 枪 / 索 三相：换相回气 6%，并夺你一分势 */
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    let guard = 0;
    while (guard++ < 4) {
        const cur = this.xiang_i || 0;
        if (cur >= 3) break;
        const th = 0.8 - cur * 0.2;
        if (this.hp > this.max_hp * th) break;
        const oldPh = this.PHASES[cur];
        this.xiang_i = cur + 1;
        this.remove_status(oldPh.id, true);
        const ph = this.PHASES[this.xiang_i];
        WORLD.XZ.buff(this, ph.id, ph.name, 999999, ph.prop, ph.desc);
        this.add_hp(Math.round(this.max_hp * 0.06));
        const lines = [
            "",
            "<hiy>周流客握兵的手势一变，斜步塌成刀架子，整个人像一张拉到满的弓——「刀相」！</hiy>",
            "<hiy>刀势未尽，他脚下一错，双手虚握成一线直刺的架势，杀意收得又细又长——「枪相」！</hiy>",
            "<hiy>枪影未散，他反手把兵刃从头到尾抹了一遍，像在把一根软索缠上自己的腕子——「索相」！</hiy>"
        ];
        this.send_room(lines[this.xiang_i]);
        if (from && from.hp > 0) WORLD.XZ.debuff(from, "xz_sd_duoshi", "夺势", 6000, { fy_per: -15 }, "夺势：被轮转的兵势一冲，防御 -15%");
    }
};

this.on_die = function (killer) {
    WORLD.SHIDAO && WORLD.SHIDAO.finish(this, killer);
};