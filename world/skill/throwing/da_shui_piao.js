this.inherits(SKILL);
this.id = "da_shui_piao";
this.name = "打水漂";
this.grade = 0;
this.type = SKILL_TYPES.SKILL;
this.desc = "石片贴着水面跳。跳几下不重要，重要的是手腕那一下。";
this.upgrade = "san_dian_shi";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手，几点东西扑向$n的$l",
    "$N袖口一翻，暗光直奔$n的$l"
];
this.can_enables = ["throwing"];
this.learn_condition = {
    max_mp: 0,
    skill: {
        throwing: 0
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.275 };
};
this.query_enable_prop = function (lv) {
    return {
        throwing: {
            gj: CURVE(lv) * 0.550,
            mz: CURVE(lv) * 0.303
        }
    };
};
// 这一录没有独立绝招，靠熟。

