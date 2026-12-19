/* 天律主·衡 —— 天律台首领：守着一杆秤的人；他不问世事善恶，只问一事——你这一身分量，究竟合不合自己立的那条规矩。 */
this.inherits(MONSTER);
this.set({
    name: "天律主·衡", gender: 1, score: 38,
    desc: "合道心石台上立着一位青袍人，面容清正，眉眼间没有半点火气，也没有半点笑意。他一手按着悬在半空的那杆长秤，秤砣垂在正中，稳得像嵌进了虚空里；另一只手袖在身后，指间无物，却像是握着这世间所有条文的绳头。你踏上石台，他抬眼，语气平得像秤杆：「天律有四十九级，走到这里的，你是一个。我不问你杀了多少、救了多少。我只问你一句——你这一路走上来，可曾有一条规矩，是你自己立给自己守的？」不待你答，他已把秤杆一提：「答不上来，就过不去。」"
});
WORLD.XZ.monster(this, 4990, "boss");
this.skill_map(["force", 4990], ["parry", 4950], ["club", 4950], ["whip", 4950], ["throwing", 4950], ["taiqing_ningxi_jing", 4990, "force"], ["dayan_hedao_gun", 4990, "club"], ["tianxian_suo", 4990, "whip"], ["tianlv_feigui", 4990, "throwing"], ["taishang_buzheng_jing", 4980, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_tianlv_lv", "天律", 999999, { gj_per: 22, mz_per: 16, bj_per: 14 }, "天律：条条在身，攻+/命中+/暴+");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.xuanlv && this.hp <= this.max_hp * 0.65) {
        this.xuanlv = true;
        this.remove_status("xz_tianlv_lv", true);
        this.send_room("<hio>天律主·衡把长秤往空中一悬，秤杆一横，四十九级石阶上的律文一齐离阶浮起，绕着他缓缓旋转，一条一条亮得刺眼——「悬律」！</hio>");
        WORLD.XZ.buff(this, "xz_xuanlv", "悬律", 999999, { gj_per: 26, ds_per: 18, gjsd_per: 20 }, "悬律：万律悬身，攻+/速+/闪避+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_xuanfeng", name: "悬锋", duration: 6000, downside: true, no_diff: true, override: 2, desc: "头顶悬着一条条律文的锋刃，进退失据：防御、闪避下降", prop: { fy_per: -18, ds_per: -14 }, start_msg: "$n只觉头顶有一条条锋刃悬着，每一动都像在触律，护势与步法俱乱。" });
            }
        }
    }
    if (!this.hedao && this.hp <= this.max_hp * 0.35) {
        this.hedao = true;
        this.remove_status("xz_xuanlv", true);
        this.clear_downside(true);
        this.send_room("<hio>天律主·衡把长秤轻轻放下，秤杆与秤砣竟一齐散了，化作一线清光绕着他缓缓流转。他闭目片刻，再睁眼时，那一身森严的条文不见了，只剩下一种与天地合在一处的静——「合道」！</hio>");
        WORLD.XZ.buff(this, "xz_hedao", "合道", 999999, { gj_per: 30, bj_per: 26, diff_sh_per: 18 }, "合道：法度与身相合，攻+/暴+/减伤+");
        this.set_temp("reflect", { pct: 18, id: "xz_hedao_fs" }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_lvfu", name: "律缚", duration: 6000, downside: true, no_diff: true, override: 2, desc: "周身的规矩像无形绳索缠上来：命中、速度下降", prop: { mz_per: -16, gjsd_per: -14 }, start_msg: "$n只觉四面八方有看不见的条文缠上来，一举手一投足，都像在违什么约。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.heng_n = (this.heng_n || 0) + 1;
    if (this.heng_n % 3 === 0) {
        target.send_room("<hir>天律主·衡五指一张，那杆长秤在虚空中一横，秤钩朝$N勾来，勾的不是人，是$N这一身分量——「权衡」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.32), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_heng_ya", name: "失衡", duration: 5000, downside: true, no_diff: true, override: 2, desc: "被秤钩勾得失了平衡：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
        }
    }
};
this.set_drop(
    { obj: "res/tianlv_jin", min: 4, max: 7, odds: 10000 },
    { obj: "eq/tianlv/chi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/tianlv/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/tianlv/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/tianlv/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#tianlv_feigui", min: 1, max: 1, odds: 180 },
    { obj: "book/book#xuanlv_duanzui_qiang", min: 1, max: 1, odds: 180 },
    { obj: "book/book#taishang_buzheng_jing", min: 1, max: 1, odds: 180 },
    { obj: "book/book#dayan_hedao_gun", min: 1, max: 1, odds: 100 },
    { obj: "book/book#tianxian_suo", min: 1, max: 1, odds: 100 },
    { obj: "st/wudaoshi", min: 5, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 500, max: 700, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
