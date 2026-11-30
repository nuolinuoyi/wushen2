this.inherits(SKILL);
this.id = "chang_xi";
this.name = "长息";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "一口气走完一条长街。走到头，气还没尽。";
this.upgrade = "xing_chen";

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
    return { max_mp: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        force: {
            max_mp: lv * 1.4,
            gj: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

