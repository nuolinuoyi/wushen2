/* 星狼 —— 紫微墟小怪：城荒之后从天上下来的一族狼，皮毛上点着一粒一粒的白星。 */
this.inherits(MONSTER);
this.set({
    name: "星狼", gender: 1, score: 7,
    desc: "一头灰黑的大狼，从脊背到尾根，零零落落生着十几粒白毛，排布像一小段星序。它的脚步轻得几乎听不见，四爪落地时爪尖会亮一下极淡的银光。它不嚎，只把身子压得很低，绕着圈慢慢地走，那十几粒白毛便随着它的步子一点一点移，像天上有星在转。"
});
WORLD.XZ.monster(this, 2660, "normal");
this.skill_map(["force", 2660], ["dodge", 2620], ["bite", 2620], ["taotie_tuntian_shi", 2660, "bite"], ["xingyun_huanying_bu", 2620, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.add_status({ id: "xz_xinglang_yao", name: "星芒", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被星狼爪尖的银芒划了一下：命中下降", prop: { mz_per: -15 } });
        target.send_room("<hiy>星狼爪尖银芒一闪，在$N眼前拖出一道白痕，$N只看了一眼，眼睛竟有些花了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/ziwei_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/ziwei/yi", min: 1, max: 1, odds: 150 },
    { obj: "eq/ziwei/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#tunxu_shijie_jue", min: 1, max: 1, odds: 120 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
