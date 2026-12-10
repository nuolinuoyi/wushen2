this.inherits(SKILL);
this.id = "chan_zhi";
this.name = "缠指";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "丝在指头上绕两圈。绕紧了，指头能感觉到对面心跳。";
this.upgrade = "wu_sheng_kou";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N手腕一抖，$W抽在半空，末梢落在$n的$l",
    "$N绕了一圈，$W从背后卷向$n的$l"
];
this.can_enables = ["whip"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        whip: 1
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.425 };
};
this.query_enable_prop = function (lv) {
    return {
        whip: {
            gj: CURVE(lv) * 0.850,
            mz: CURVE(lv) * 0.468
        }
    };
};
// 这一录没有独立绝招，靠熟。

