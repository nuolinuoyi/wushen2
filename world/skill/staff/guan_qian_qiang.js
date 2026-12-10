this.inherits(SKILL);
this.id = "guan_qian_qiang";
this.name = "关前枪";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "关在跟前，枪在手里。这一下出去，关就守住了。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N把$W端平，直直戳向$n的$l",
    "$N抖了一下腕，$W像蛇一样钻向$n的$l"
];
this.can_enables = ["staff"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        staff: 200
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: CURVE(lv) * 2.300,
            mz: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "定寒",
        distime: 9000,
        mp: 30,
        release_time: 0,
        weapon_type: WEAPON_TYPE.STAFF,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，关前枪的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "关前枪收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

