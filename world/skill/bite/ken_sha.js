this.inherits(SKILL);
this.id = "ken_sha";
this.name = "啃砂";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "砂是啃不动的。啃不动也要啃，牙就硬了。";
this.upgrade = "qun_sha";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N低头一咬，牙齿扣住$n的$l",
    "$N扑上去，一口咬在$n的$l"
];
this.can_enables = ["bite"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        bite: 10
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        bite: {
            gj: CURVE(lv) * 1.150,
            mz: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

