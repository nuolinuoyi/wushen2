this.inherits(SKILL);
this.id = "yao_sheng_shu";
this.name = "咬绳";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "绳子一咬就断。断在半空，上面的人就掉下来。";
this.upgrade = "ken_mu";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N低头一咬，牙齿扣住$n的$l",
    "$N扑上去，一口咬在$n的$l"
];
this.can_enables = ["bite"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        bite: 1
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.425 };
};
this.query_enable_prop = function (lv) {
    return {
        bite: {
            gj: CURVE(lv) * 0.850,
            mz: CURVE(lv) * 0.468
        }
    };
};
// 这一录没有独立绝招，靠熟。

