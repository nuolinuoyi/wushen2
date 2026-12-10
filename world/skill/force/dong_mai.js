this.inherits(SKILL);
this.id = "dong_mai";
this.name = "冻脉";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "先把脉冻住，血才流得慢。流得慢，伤口就有时间。";
this.upgrade = "ping_xi";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N气息一沉，掌上裹着一层闷劲，压向$n的$l",
    "$N吐出一口长气，气随掌走，撞向$n的$l"
];
this.can_enables = ["force"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        force: 10
    }
};
this.query_prop = function (lv) {
    return { max_mp: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        force: {
            max_mp: CURVE(lv) * 1.150,
            gj: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

