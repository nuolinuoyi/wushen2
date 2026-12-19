/* 残剑灵 —— 玉京剑冢小怪：断剑里散不去的执念。 */
this.inherits(MONSTER);
this.set({
    name: "残剑灵", gender: 1, score: 8,
    desc: "一团半透明的灰白影子，只有上半身，腰以下拖成一缕淡淡的烟。它手里握着一柄断了一截的剑，断口处泛着极淡的光。它没有脸，但只要它抬起剑，你就能清楚地感觉到有一道锐利的目光落在你喉头。"
});
WORLD.XZ.monster(this, 560, "normal");
this.skill_map(["bite", 560], ["dodge", 520], ["sword", 560], ["liushuang_shisanjian", 560, "sword"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.28) {
        WORLD.XZ.mark(this, "jianyi", "剑意", 5, "残剑灵心口那点剑意：每层使其下一次反击更锋利");
        let n = this.query_status("jianyi");
        if (n >= 3) {
            this.remove_status("jianyi", true);
            from.send_room("<hiy>残剑灵身上的剑意忽然一敛——它在等一个机会！</hiy>", this);
            let d = Math.round(this.gj * 1.4);
            this.call_out(function () { if (from.hp > 0) { from.send_room("<hir>残剑灵一剑刺出，一道白虹贯穿了$N的肩头！</hir>"); from.damage2(d, this); WORLD.COMBAT.killCheck(this, from); } }, 1200);
        }
    }
};
this.set_drop(
    { obj: "res/canjian_hunjing", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 },
    { obj: "book/book#liushuang_jianzhen", min: 1, max: 1, odds: 160 }
);
