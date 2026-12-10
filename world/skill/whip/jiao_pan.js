this.inherits(SKILL);
this.id = "jiao_pan";
this.name = "绞盘";
this.grade = 0;
this.type = SKILL_TYPES.SKILL;
this.desc = "盘一转，索就紧。转的人不急，索就不崩。";
this.upgrade = "rao_pan";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N手腕一抖，$W抽在半空，末梢落在$n的$l",
    "$N绕了一圈，$W从背后卷向$n的$l"
];
this.can_enables = ["whip"];
this.learn_condition = {
    max_mp: 0,
    skill: {
        whip: 0
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.275 };
};
this.query_enable_prop = function (lv) {
    return {
        whip: {
            gj: CURVE(lv) * 0.550,
            mz: CURVE(lv) * 0.303
        }
    };
};
// 这一录没有独立绝招，靠熟。

