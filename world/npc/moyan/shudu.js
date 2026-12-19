/* 书蠹 —— 玄丘墨魇小怪：吃字长大的蠹虫。 */
this.inherits(MONSTER);
this.set({
    name: "书蠹", gender: 1, score: 10,
    desc: "一只巴掌大的银白色蠹虫，背壳上密布着一圈圈细密的纹路，仔细看，那些纹路竟是一个个极小的字。它趴在书脊上啃食书页，啃过的地方留下一道道蜿蜒的空缺，像是被谁用指甲划去的句子。"
});
WORLD.XZ.monster(this, 650, "normal");
this.skill_map(["bite", 650], ["dodge", 640], ["parry", 650], ["wanjuan_shubi", 650, "parry"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.2) {
        from.send_room("<hig>书蠹被击落时，体内洒出一片细碎的字屑，钻进了$N的七窍。</hig>", this);
        WORLD.COMBAT.dot(from, this, { id: "zhi_fen", name: "字屑", dmg: Math.round(this.gj * 0.45), count: 3, every: 4000, desc: "字屑入体：每逢发作便觉脑中嗡嗡作响" });
    }
};
this.set_drop(
    { obj: "res/mopo", min: 1, max: 2, odds: 2600 },
    { obj: "eq/moyan/xue", min: 1, max: 1, odds: 460 },
    { obj: "book/book#xuanqiu_buer_yu", min: 1, max: 1, odds: 160 }
);
