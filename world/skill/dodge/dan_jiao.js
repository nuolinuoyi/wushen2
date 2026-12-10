this.inherits(SKILL);
this.id = "dan_jiao";
this.name = "单脚";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "一只脚站着，另一只抬起来。抬起来的那只，随时能走。";
this.upgrade = "shun_shui_piao";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        dodge: 10
    }
};
this.query_prop = function (lv) {
    return { ds: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: CURVE(lv) * 1.150,
            mz: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

