this.inherits(SKILL);
this.id = "chen_zhong";
this.name = "沉钟";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "一棍落下去，声音像庙里的钟，闷，久。";
this.upgrade = "";

this.attack_actions = [
    "$N横过$W，压着风砸向$n的$l",
    "$N抡起$W，一路砸到底，落在$n的$l"
];
this.can_enables = ["club"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        club: 20
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        club: {
            gj: lv * 2.1,
            mz: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "压顶",
        distime: 9000,
        mp: 18,
        release_time: 0,
        weapon_type: WEAPON_TYPE.CLUB,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，沉钟的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "沉钟收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

