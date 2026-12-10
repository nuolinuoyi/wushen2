this.inherits(SKILL);
this.id = "huan_shou";
this.name = "换手";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "一只手累了换另一只。换的时候矛不能落。";
this.upgrade = "guan_qian_qiang";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N把$W端平，直直戳向$n的$l",
    "$N抖了一下腕，$W像蛇一样钻向$n的$l"
];
this.can_enables = ["staff"];
this.learn_condition = {
    max_mp: 800,
    skill: {
        staff: 80
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.950 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: CURVE(lv) * 1.900,
            mz: CURVE(lv) * 1.045,
            bj_per: 4
        }
    };
};

this.pfm = {
    burst: {
        name: "定寒",
        distime: 9000,
        mp: 26,
        release_time: 0,
        weapon_type: WEAPON_TYPE.STAFF,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，换手的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "换手收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

