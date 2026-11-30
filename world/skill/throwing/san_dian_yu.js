this.inherits(SKILL);
this.id = "san_dian_yu";
this.name = "三点雨";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "三枚一起走，落点像下雨。躲得过一滴，躲不过三滴。";
this.upgrade = "wu_sheng";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手，几点东西扑向$n的$l",
    "$N袖口一翻，暗光直奔$n的$l"
];
this.can_enables = ["throwing"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        throwing: 10
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        throwing: {
            gj: CURVE(lv) * 1.150,
            mz: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

