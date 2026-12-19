/* 狐火 —— 荒祠狐火小怪：一团会追人的绿火。 */
this.inherits(MONSTER);
this.set({
    name: "狐火", gender: 1, score: 12,
    desc: "一团悬在半空的幽绿火苗，下面拖着一截细细的、像是尾巴的火舌。它飘得很慢，火苗却忽明忽暗地颤，凑近了能闻到一股冷冽的脂粉香，香里又夹着一丝焦味。"
});
WORLD.XZ.monster(this, 230, "normal");
this.skill_map(["bite", 230], ["dodge", 200], ["sword", 230], ["qingming_jianlan", 230, "sword"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.25) {
        WORLD.COMBAT.dot(from, this, { id: "huhuo_burn", name: "狐火灼", dmg: Math.round(this.gj * 0.45), count: 2, every: 5000, desc: "狐火附在衣上，每隔一息灼烧一次" });
    }
};
this.set_drop(
    { obj: "res/huhuo_dengxin", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 200 },
    { obj: "book/book#qingming_jianlan", min: 1, max: 1, odds: 220 }
);
