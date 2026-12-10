this.inherits(SKILL);
this.id = "ping_she";
this.name = "平射";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "平着射，别抬。抬了，箭就往下掉。";
this.upgrade = "san_lian_nu";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手，几点东西扑向$n的$l",
    "$N袖口一翻，暗光直奔$n的$l"
];
this.can_enables = ["throwing"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        throwing: 1
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.425 };
};
this.query_enable_prop = function (lv) {
    return {
        throwing: {
            gj: CURVE(lv) * 0.850,
            mz: CURVE(lv) * 0.468
        }
    };
};
// 这一录没有独立绝招，靠熟。

