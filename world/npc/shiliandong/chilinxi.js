/* 赤鳞蜥 —— 赤梧试炼洞小怪：火岩上的蜥蜴。 */
this.inherits(MONSTER);
this.set({
    name: "赤鳞蜥", gender: 1, score: 8,
    desc: "一头牛犊大小的蜥蜴，背上的鳞片赤红如火，鳞缝间渗出的黏液滴在石头上，滋地冒起一缕白烟。它伏在洞壁的凹处一动不动，直到你走过，才倏地一尾扫来，尾梢带着一道灼人的热风。"
});
WORLD.XZ.monster(this, 360, "normal");
this.skill_map(["bite", 360], ["dodge", 330], ["blade", 360], ["duanyue_liedao", 360, "blade"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        WORLD.COMBAT.dot(target, this, { id: "shao_zhuo", name: "灼伤", dmg: Math.round(this.gj * 0.4), count: 2, every: 5000, desc: "赤鳞蜥的黏液沾在皮肉上，灼痛不止" });
    }
};
this.set_drop(
    { obj: "res/chitong_jing", min: 1, max: 2, odds: 2800 },
    { obj: "eq/shiliandong/xue", min: 1, max: 1, odds: 480 },
    { obj: "book/book#duanyue_liedao", min: 1, max: 1, odds: 200 }
);
