this.inherits(SKILL);
this.id = "jiu_zhuang";
this.name = "旧桩式";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "坳口那根半埋的木桩，就是当年练枪用的。戳它，别戳空。";
this.upgrade = "chang_ye";

this.attack_actions = [
    "$N把$W端平，直直戳向$n的$l",
    "$N抖了一下腕，$W像蛇一样钻向$n的$l"
];
this.can_enables = ["staff"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        staff: 1
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

