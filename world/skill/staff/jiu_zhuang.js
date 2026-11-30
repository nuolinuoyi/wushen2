this.inherits(SKILL);
this.id = "jiu_zhuang";
this.name = "旧桩式";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "坳口那根半埋的木桩，就是当年练枪用的。戳它，别戳空。";
this.upgrade = "chang_ye";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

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
    return { gj: CURVE(lv) * 0.425 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: CURVE(lv) * 0.850,
            mz: CURVE(lv) * 0.468
        }
    };
};
// 这一录没有独立绝招，靠熟。

