this.inherits(SKILL);
this.id = "dui_lie_zhan";
this.name = "队列斩";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "一排人同时落剑。谁慢一下，阵上就多一个缺口。";
this.upgrade = "san_die";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N把$W横在身前，脚下不丁不八，照着$n的$l递过去",
    "$N侧身，$W顺着砂面滑出去，落在$n的$l"
];
this.can_enables = ["sword"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        sword: 1
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.425 };
};
this.query_enable_prop = function (lv) {
    return {
        sword: {
            gj: CURVE(lv) * 0.850,
            mz: CURVE(lv) * 0.468
        }
    };
};
// 这一录没有独立绝招，靠熟。

