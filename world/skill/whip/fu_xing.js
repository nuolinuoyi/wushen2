this.inherits(SKILL);
this.id = "fu_xing";
this.name = "缚星索";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "把鞭当绳使。缠住的不是手脚，是退路。";
this.upgrade = "";

this.attack_actions = [
    "$N手腕一抖，$W抽在半空，末梢落在$n的$l",
    "$N绕了一圈，$W从背后卷向$n的$l"
];
this.can_enables = ["whip"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        whip: 20
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        whip: {
            gj: lv * 2.1,
            mz: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "缠尾",
        distime: 9000,
        mp: 18,
        release_time: 0,
        weapon_type: WEAPON_TYPE.WHIP,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，缚星索的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "缚星索收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

