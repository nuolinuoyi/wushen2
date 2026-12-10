this.inherits(SKILL);
this.id = "xi_zhuang";
this.name = "系桩";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "桩是死的，绳是活的。活的一圈缠上去，就都不动了。";
this.upgrade = "jiao_suo";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N手腕一抖，$W抽在半空，末梢落在$n的$l",
    "$N绕了一圈，$W从背后卷向$n的$l"
];
this.can_enables = ["whip"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        whip: 10
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        whip: {
            gj: CURVE(lv) * 1.150,
            mz: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

