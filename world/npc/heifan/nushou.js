/* 水寨弩手 —— 黑帆水寨小怪：望楼上的弩。 */
this.inherits(MONSTER);
this.set({
    name: "水寨弩手", gender: 1, score: 8,
    desc: "一个精瘦的水匪，半跪在木栏后头，肩上架着一具上了弦的铜弩。弩臂上缠着防潮的鱼皮，弩槽里那支箭的箭镞抹着一层暗青色的东西。他眯起一只眼，嘴里低低数着数，数到三便扣下扳机。"
});
WORLD.XZ.monster(this, 480, "normal");
this.skill_map(["bite", 480], ["dodge", 450], ["staff", 480], ["lieyun_chuanxiao", 480, "staff"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "posun", "破甲", 5000, { fy_per: -12 }, "被弩箭射中甲缝：防御下降 12%");
        target.send_room("<hiy>$N的护身衣甲被弩箭钻入一道缝隙，护体之力散了几分。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/haichen_tie", min: 1, max: 2, odds: 2500 },
    { obj: "eq/heifan/xue", min: 1, max: 1, odds: 500 },
    { obj: "book/book#lieyun_chuanxiao", min: 1, max: 1, odds: 180 }
);
