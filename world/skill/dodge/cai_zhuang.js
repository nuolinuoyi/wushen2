this.inherits(SKILL);
this.id = "cai_zhuang";
this.name = "踩桩";
this.grade = 0;
this.type = SKILL_TYPES.SKILL;
this.desc = "桩顶只有巴掌大。站不住的人，先学会站。";
this.upgrade = "huan_zhuang";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 0,
    skill: {
        dodge: 0
    }
};
this.query_prop = function (lv) {
    return { ds: CURVE(lv) * 0.275 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: CURVE(lv) * 0.550,
            mz: CURVE(lv) * 0.303
        }
    };
};
// 这一录没有独立绝招，靠熟。

