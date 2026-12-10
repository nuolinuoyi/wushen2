this.inherits(SKILL);
this.id = "lie_xi";
this.name = "列息";
this.grade = 0;
this.type = SKILL_TYPES.SKILL;
this.desc = "一队人一起呼吸。呼吸整齐，脚步才整齐。";
this.upgrade = "chang_hu";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N气息一沉，掌上裹着一层闷劲，压向$n的$l",
    "$N吐出一口长气，气随掌走，撞向$n的$l"
];
this.can_enables = ["force"];
this.learn_condition = {
    max_mp: 0,
    skill: {
        force: 0
    }
};
this.query_prop = function (lv) {
    return { max_mp: CURVE(lv) * 0.275 };
};
this.query_enable_prop = function (lv) {
    return {
        force: {
            max_mp: CURVE(lv) * 0.550,
            gj: CURVE(lv) * 0.303
        }
    };
};
// 这一录没有独立绝招，靠熟。

