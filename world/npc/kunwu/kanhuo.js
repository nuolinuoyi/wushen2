/* 看火匠 —— 昆吾山小怪：守着剑胚林的老人，能一眼看出哪一柄剑胚「成得了器」。 */
this.inherits(MONSTER);
this.set({
    name: "看火匠", gender: 1, score: 7,
    desc: "一个背驼得快折到地上的老人，手里提着一盏用铜皮围成的小灯，灯里的火苗小得像一颗豆子，却亮得能照见人骨头缝里的影子。他在剑胚林里慢慢走，走一步敲一下剑胚，被敲得响声清越的，他就点点头；响声发闷的，他就摇头叹一口气。老人腰上还掖着一本卷了边的册子，每敲一柄便要翻开添上一笔，册页已经厚得快要散开。",
});
WORLD.XZ.monster(this, 3250, "normal");
this.skill_map(["force", 3250], ["parry", 3200], ["club", 3200], ["kouguan_shouye_jue", 3240, "parry"], ["bengshi_liebei_gun", 3230, "club"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_kanhuo_qing", name: "一记闷香", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被老人用铜灯敲了一记：命中、闪避下降", prop: { mz_per: -10, ds_per: -10 } });
        target.send_room("<hiy>看火匠抬手把铜灯在$N手背上轻轻一磕，灯焰晃了晃，$N只觉半边身子都跟着暗了一瞬。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/kunwu_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/kunwu/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#duanbo_dinglang_qiang", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
