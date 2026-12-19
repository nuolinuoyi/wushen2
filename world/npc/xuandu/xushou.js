/* 墟兽 —— 玄都外城小怪：墟潮里生出来的兽。 */
this.inherits(MONSTER);
this.set({
    name: "墟兽", gender: 1, score: 8,
    desc: "一头形似狼却比狼大上两圈的兽，皮毛是灰黑色的，脊背上裂着一道口子，口子里透出幽蓝的光，随着它的心跳一明一灭。它没有眼睛，只有额头上一个深深的凹坑，凹坑里一团蓝光慢慢地转着。"
});
WORLD.XZ.monster(this, 940, "normal");
this.skill_map(["bite", 940], ["dodge", 900], ["blade", 940], ["xueyue_wuhen", 940, "blade"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.22) {
        from.send_room("<hir>墟兽脊背裂口里喷出一缕幽蓝的光，缠上了$N的手臂。</hir>", this);
        WORLD.COMBAT.dot(from, this, { id: "xu_shi", name: "墟蚀", dmg: Math.round(this.gj * 0.5), count: 3, every: 4000, desc: "墟潮之力入体：每逢发作便侵蚀气血" });
    }
};
this.set_drop(
    { obj: "res/xuhe", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 320 },
    { obj: "book/book#xueyue_wuhen", min: 1, max: 1, odds: 140 }
);
