this.inherits(SKILL);
this.id = "an_qiang";
this.name = "暗枪";
this.grade = 0;
this.type = SKILL_TYPES.SKILL;
this.desc = "枪杆漆黑，靠在门后。进门的人先撞上它。";
this.upgrade = "mo_qiang";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N把$W端平，直直戳向$n的$l",
    "$N抖了一下腕，$W像蛇一样钻向$n的$l"
];
this.can_enables = ["staff"];
this.learn_condition = {
    max_mp: 0,
    skill: {
        staff: 0
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.275 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: CURVE(lv) * 0.550,
            mz: CURVE(lv) * 0.303
        }
    };
};
// 这一录没有独立绝招，靠熟。

