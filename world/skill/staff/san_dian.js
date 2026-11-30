this.inherits(SKILL);
this.id = "san_dian";
this.name = "三点寒";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "三下，都在同一个地方。第一下试，第二下定，第三下收。";
this.upgrade = "";

this.attack_actions = [
    "$N把$W端平，直直戳向$n的$l",
    "$N抖了一下腕，$W像蛇一样钻向$n的$l"
];
this.can_enables = ["staff"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        staff: 20
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        staff: {
            gj: lv * 2.1,
            mz: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "定寒",
        distime: 9000,
        mp: 18,
        release_time: 0,
        weapon_type: WEAPON_TYPE.STAFF,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，三点寒的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "三点寒收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

