this.inherits(SKILL);
this.id = "chao_qi";
this.name = "潮气";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "潮气顺着经络走，走到哪儿，哪儿就发凉。";
this.upgrade = "leng_chao";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N气息一沉，掌上裹着一层闷劲，压向$n的$l",
    "$N吐出一口长气，气随掌走，撞向$n的$l"
];
this.can_enables = ["force"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        force: 1
    }
};
this.query_prop = function (lv) {
    return { max_mp: CURVE(lv) * 0.425 };
};
this.query_enable_prop = function (lv) {
    return {
        force: {
            max_mp: CURVE(lv) * 0.850,
            gj: CURVE(lv) * 0.468
        }
    };
};
// 这一录没有独立绝招，靠熟。

