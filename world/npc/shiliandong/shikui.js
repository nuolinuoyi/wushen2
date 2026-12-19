/* 石傀 —— 赤梧试炼洞小怪：吸了火气的石头。 */
this.inherits(MONSTER);
this.set({
    name: "石傀", gender: 1, score: 8,
    desc: "一尊半人高的石疙瘩，浑身坑坑洼洼，石缝里泛着暗红的热光。它的脑袋是一整块圆石，只凿了两个黑洞当眼睛，洞里有一点余烬似的红光一明一灭。它走起来很慢，每一步都踩得地面一震，肩头的碎石簌簌往下掉。"
});
WORLD.XZ.monster(this, 350, "normal");
this.skill_map(["bite", 350], ["parry", 320], ["blade", 350], ["duanyue_liedao", 350, "blade"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && this.query_status("shijia") <= 0 && Math.random() < 0.35) {
        WORLD.XZ.buff(this, "shijia", "石皮", 5000, { diff_sh: 20 }, "石傀的石皮凝了一层：受到的伤害减免 20%");
    }
};
this.set_drop(
    { obj: "res/chitong_jing", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 220 },
    { obj: "book/book#bengyue_zhang", min: 1, max: 1, odds: 180 }
);
