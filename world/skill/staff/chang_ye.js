this.inherits(SKILL);
this.id = "chang_ye";
this.name = "长夜挑灯";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "夜里看不见，就照着灯芯那点光刺。刺的是光，中的人。";
this.upgrade = "san_dian";

this.attack_actions = [
    "$N把$W端平，直直戳向$n的$l",
    "$N抖了一下腕，$W像蛇一样钻向$n的$l"
];
this.can_enables = ["staff"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        staff: 10
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

