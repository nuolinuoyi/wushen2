this.inherits(SKILL);
this.id = "tun_guang";
this.name = "吞光";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "一口吞掉眼前的光。黑下来的一瞬，谁也看不清谁。";
this.upgrade = "";

this.attack_actions = [
    "$N低头一咬，牙齿扣住$n的$l",
    "$N扑上去，一口咬在$n的$l"
];
this.can_enables = ["bite"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        bite: 20
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        bite: {
            gj: lv * 2.1,
            mz: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "吞影",
        distime: 9000,
        mp: 18,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，吞光的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "吞光收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

