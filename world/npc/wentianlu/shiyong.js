/* 阶前石俑 —— 问天古道小怪：守在古道口、替后来人试脚的石头人。 */
this.inherits(MONSTER);
this.set({
    name: "阶前石俑", gender: 1, score: 6,
    desc: "一尊与常人等高的青石人，立在古道口第一级台阶旁，身上没有甲，脸上没有五官，只在胸口被人凿了一个拳头大的凹槽——槽里积着半槽清亮的水。它原本只是块守路的石头，直到有脚步声靠近，石像的肩头才「咔」地动了一下，抬起一只巴掌，摊开，像是在说：过路可以，先接我一掌。"
});
WORLD.XZ.monster(this, 1840, "normal");
this.skill_map(["force", 1840], ["unarmed", 1800], ["fuhai_fantian_zhang", 1840, "unarmed"], ["hantian_zhang", 1820, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        target.add_status({ id: "xz_shiyong_z", name: "石掌", duration: 1800, is_busy: true, downside: true, no_diff: true, override: 2, start_msg: "$n被石俑那一掌拍中胸口，一口气堵在喉头，半晌缓不过来。" });
    }
};
this.set_drop(
    { obj: "res/wentian_shi", min: 1, max: 1, odds: 2400 },
    { obj: "eq/wentian/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#xingyun_huanying_bu", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
