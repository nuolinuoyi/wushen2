this.inherits(SKILL);
this.id = "lie_quan";
this.name = "猎犬";
this.grade = 0;
this.type = SKILL_TYPES.SKILL;
this.desc = "鼻尖贴地，一路跟。跟得久了，猎物自己会累。";
this.upgrade = "pu_quan";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N低头一咬，牙齿扣住$n的$l",
    "$N扑上去，一口咬在$n的$l"
];
this.can_enables = ["bite"];
this.learn_condition = {
    max_mp: 0,
    skill: {
        bite: 0
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.275 };
};
this.query_enable_prop = function (lv) {
    return {
        bite: {
            gj: CURVE(lv) * 0.550,
            mz: CURVE(lv) * 0.303
        }
    };
};
// 这一录没有独立绝招，靠熟。

