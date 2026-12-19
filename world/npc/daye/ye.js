/* 大冶主·冶 —— 大冶首领：守着炉心打了一辈子铁的人；他敲的不是铁，是每一个走进来的人身上还没化开的那块骨头。 */
this.inherits(MONSTER);
this.set({
    name: "大冶主·冶", gender: 1, score: 38,
    desc: "炉心玄铁台上坐着一位赤膊的汉子，肩背上的旧疤被火光照得一条一条发亮，像是被火星烫了一辈子也未曾退过。他手里的锤起起落落，落下去敲的是膝前那一块被敲得极薄的旧铁，敲一下，炉心里那一点亮得刺眼的火便跟着跳一下，仿佛那一点火是凭他这一锤一锤敲出来的。听见人来，他不抬头，锤却没停：「坐吧。你身上总有一块骨头是硬的，我替你敲软它——敲软了，才铸得成器。」"
});
WORLD.XZ.monster(this, 4290, "boss");
this.skill_map(["force", 4290], ["parry", 4250], ["staff", 4250], ["taiqing_ningxi_jing", 4290, "force"], ["bailian_cuifeng_qiang", 4290, "staff"], ["tianxin_shoulu_jue", 4280, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_luwen", "炉温", 999999, { gj_per: 18, fy_per: 18 }, "炉温：以身为炉，攻防俱升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.gufeng && this.hp <= this.max_hp * 0.6) {
        this.gufeng = true;
        this.remove_status("xz_luwen", true);
        this.send_room("<hio>大冶主·冶把锤往膝前一搁，深吸一口气，胸膛竟像一只巨大的风箱般鼓了起来；四面的热浪应声倒卷，整座炉膛的火齐齐往他一个人身上收——「鼓风」！</hio>");
        WORLD.XZ.buff(this, "xz_gufeng", "鼓风", 999999, { gj_per: 30, bj_per: 25, gjsd_per: 20 }, "鼓风：炉火大盛，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_fengxiao", name: "风啸", duration: 6000, downside: true, no_diff: true, override: 2, desc: "热风灌满耳目，看不清也稳不住：命中、闪避下降", prop: { mz_per: -16, ds_per: -14 }, start_msg: "$n被那阵倒卷的热风迎面一灌，两眼刺痛，脚下竟有些站不稳。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.jianhuo_n = (this.jianhuo_n || 0) + 1;
    if (this.jianhuo_n % 3 === 0) {
        target.send_room("<hir>大冶主·冶把锤头往玄铁台上一磕，一蓬烧红的火星应声弹起，劈头盖脸朝$N泼去——「溅火」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.28), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            WORLD.COMBAT.dot(target, this, { id: "xz_cuihuo_dot", name: "淬火", dmg: Math.round(this.gj * 0.3), count: 2, every: 5000, desc: "火星烙进衣甲，火毒顺着骨缝往里钻", tick_msg: "<hir>$N衣甲下被火星烙过的地方又烫了起来，火毒顺着骨缝慢慢往里钻。</hir>" });
        }
    }
};
this.set_drop(
    { obj: "res/chixin_tie", min: 4, max: 6, odds: 10000 },
    { obj: "eq/daye/jian", min: 1, max: 1, odds: 1600 },
    { obj: "eq/daye/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/daye/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/daye/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#tianxin_shoulu_jue", min: 1, max: 1, odds: 900 },
    { obj: "book/book#bailian_cuifeng_qiang", min: 1, max: 1, odds: 600 },
    { obj: "st/wudaoshi", min: 4, max: 5, odds: 10000 },
    { obj: "st/xuanjing", min: 320, max: 410, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
