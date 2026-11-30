this.inherits(SKILL);
this.id = "bai_xian";
this.name = "白线";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "出手只剩一道白。看过的人都说像砂面上被风划开的一线。";
this.upgrade = "";

this.attack_actions = [
    "$N把$W横在身前，脚下不丁不八，照着$n的$l递过去",
    "$N侧身，$W顺着砂面滑出去，落在$n的$l"
];
this.can_enables = ["sword"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        sword: 20
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        sword: {
            gj: lv * 2.1,
            mz: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "一线",
        distime: 9000,
        mp: 18,
        release_time: 0,
        weapon_type: WEAPON_TYPE.SWORD,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，白线的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "白线收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

