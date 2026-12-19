/* 毒师 —— 黑帆水寨小怪：寨里配毒的人。 */
this.inherits(MONSTER);
this.set({
    name: "水寨毒师", gender: 1, score: 8,
    desc: "一个又干又瘦的中年人，蹲在聚义厅的角落里摆弄一排小陶瓶。他的手指被毒液染成了青黑色，指甲缝里塞满了药渣。他见你进来，也不起身，只是用一根细竹签蘸了点陶瓶里的东西，在你面前一晃，空气里立刻多了一股甜腻腻的味道。"
});
WORLD.XZ.monster(this, 490, "normal");
this.skill_map(["bite", 490], ["dodge", 460], ["jiuyou_shihun_dian", 490, "bite"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && Math.random() < 0.35) {
        WORLD.XZ.mark(target, "hai_du", "海毒", 3, "海毒入体：每层使受到的伤害加深，并持续掉血");
        target.send_room("<hig>$N的皮肉上沾了一滴青黑色的毒液，灼得人一哆嗦。</hig>", this);
        if (target.query_status("hai_du") >= 3) {
            target.remove_status("hai_du", true);
            WORLD.COMBAT.dot(target, this, { id: "haidu_fa", name: "海毒发作", dmg: Math.round(this.gj * 0.9), count: 2, every: 4000, desc: "积满三层的海毒发作" });
        }
    }
};
this.set_drop(
    { obj: "res/haichen_tie", min: 1, max: 2, odds: 2600 },
    { obj: "eq/heifan/huan", min: 1, max: 1, odds: 450 },
    { obj: "book/book#zhenyue_fumogun", min: 1, max: 1, odds: 180 }
);
