/* 心魔影 —— 问天崖·心魔劫小怪：照着你影子长出来的东西。 */
this.inherits(MONSTER);
this.set({
    name: "心魔影", gender: 1, score: 10,
    desc: "一个和你几乎一模一样的人形，只是通体笼罩在一层薄薄的灰雾里，看不清五官。它的动作总比你慢半拍，你抬手，它便迟一瞬抬手；你呼吸，它便迟一瞬呼吸。可当它抬起手里的兵刃时，那迟来的半拍却像是早已算准了你的下一招。"
});
WORLD.XZ.monster(this, 960, "normal");
this.skill_map(["bite", 960], ["dodge", 920], ["parry", 920], ["force", 900], ["sword", 960], ["qingming_wentian_jian", 960, "sword"], ["taiwei_zuowang_jing", 900, "force"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.3) {
        // 以彼之道：偷取对方一层架势返还压制
        if (from.query_status("sword_intent") > 0) {
            from.remove_status("sword_intent", true);
            this.send_room("<hiz>心魔影伸手一引，你凝在剑上的那一缕【剑意】竟被它借了去！</hiz>", this);
            let d = Math.round(this.gj * 1.2);
            from.damage2(d, this);
            WORLD.COMBAT.killCheck(this, from);
        } else {
            from.send_room("<hiz>心魔影低声道：「你怕的，从来不是我。」</hiz>", this);
            WORLD.XZ.debuff(from, "xin_huo", "心火", 6000, { gj_per: -8 }, "心火摇曳：攻击下降 8%");
        }
    }
};
this.set_drop(
    { obj: "res/daoxin", min: 1, max: 1, odds: 2000 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 320 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 320 }
);
