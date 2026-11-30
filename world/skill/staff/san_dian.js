this.inherits(SKILL);
this.id = "san_dian";
this.name = "三点寒";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "三下，都在同一个地方。第一下试，第二下定，第三下收。";
this.upgrade = "chuan_ye";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N把$W端平，直直戳向$n的$l",
    "$N抖了一下腕，$W像蛇一样钻向$n的$l"
];
this.can_enables = ["staff"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        staff: 30
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: CURVE(lv) * 1.500,
            mz: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "定寒",
        distime: 9000,
        mp: 22,
        release_time: 0,
        weapon_type: WEAPON_TYPE.STAFF,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，三点寒的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "三点寒收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

