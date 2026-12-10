this.inherits(SKILL);
this.id = "huan_zhuang";
this.name = "换桩";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "一根到另一根，中间是空的。空的那一步，就是身法。";
this.upgrade = "dan_jiao";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        dodge: 1
    }
};
this.query_prop = function (lv) {
    return { ds: CURVE(lv) * 0.425 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: CURVE(lv) * 0.850,
            mz: CURVE(lv) * 0.468
        }
    };
};
// 这一录没有独立绝招，靠熟。

