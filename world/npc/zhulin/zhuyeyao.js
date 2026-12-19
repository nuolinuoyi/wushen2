/* 竹叶妖 —— 雾吞竹林小怪：雾里千万片竹叶叠成的东西。 */
this.inherits(MONSTER);
this.set({
    name: "竹叶妖", gender: 1, score: 8,
    desc: "一团人形的绿影，由无数片湿漉漉的竹叶叠成，叶尖挂着水珠，走一步就簌簌落下几片。它没有脸，只有两片叶脉交错的竹叶，凑在一起像一双眼睛。"
});
WORLD.XZ.monster(this, 40, "normal");
this.skill_map(["bite", 40], ["dodge", 30], ["sword", 40], ["qingming_jianjue", 40, "sword"]);
this.set_drop(
    { obj: "res/qingzhu_xin", min: 1, max: 1, odds: 1800 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 150 },
    { obj: "book/book#qingming_jianjue", min: 1, max: 1, odds: 250 }
);
