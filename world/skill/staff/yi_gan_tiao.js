this.inherits(SKILL);
this.id = "yi_gan_tiao";
this.name = "一竿挑";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "竿子从底下插进去，往上一抬。抬的是整条船。";
this.upgrade = "shun_liu_ci";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N把$W端平，直直戳向$n的$l",
    "$N抖了一下腕，$W像蛇一样钻向$n的$l"
];
this.can_enables = ["staff"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        staff: 10
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: CURVE(lv) * 1.150,
            mz: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

