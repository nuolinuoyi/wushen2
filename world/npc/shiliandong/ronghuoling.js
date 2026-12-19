/* 熔火灵 —— 赤梧试炼洞小怪：熔岩里凝出的火灵。 */
this.inherits(MONSTER);
this.set({
    name: "熔火灵", gender: 1, score: 8,
    desc: "一团从熔岩里立起来的人形火，没有五官，通体是流动着的橙红浆体，脚下走过的地方留下一串焦黑的足印。它抬起手，手臂便化成一柄火舌卷向你，收回时又凝回原形。"
});
WORLD.XZ.monster(this, 370, "normal");
this.skill_map(["bite", 370], ["dodge", 340], ["blade", 370], ["duanyue_liedao", 370, "blade"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.25) {
        WORLD.COMBAT.dot(from, this, { id: "huore", name: "火毒", dmg: Math.round(this.gj * 0.5), count: 2, every: 5000, desc: "熔火灵的浆液溅在身上，烫入皮肉" });
        from.send_room("<hir>$N沾上了熔火灵的浆液，衣角腾起一簇火苗！</hir>", this);
    }
};
this.set_drop(
    { obj: "res/chitong_jing", min: 1, max: 2, odds: 3000 },
    { obj: "eq/shiliandong/huan", min: 1, max: 1, odds: 450 },
    { obj: "book/book#canyue_kuaidao", min: 1, max: 1, odds: 200 }
);
