this.inherits(SKILL);
this.id = "yi_dao_hen";
this.name = "一道痕";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "刀走完，人身上只留一道。多的没有。";
this.upgrade = "";

this.attack_actions = [
    "$N一刀从肩上落下来，砍向$n的$l",
    "$N压腕，$W贴着砂面削过去，抹向$n的$l"
];
this.can_enables = ["blade"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        blade: 20
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        blade: {
            gj: lv * 2.1,
            mz: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "断口",
        distime: 9000,
        mp: 18,
        release_time: 0,
        weapon_type: WEAPON_TYPE.BLADE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，一道痕的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "一道痕收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

