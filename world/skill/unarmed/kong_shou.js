this.inherits(SKILL);
this.id = "kong_shou";
this.name = "空手";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "手上什么都没有。所以什么都能接。";
this.upgrade = "";

this.attack_actions = [
    "$N上前半步，一掌推向$n的$l",
    "$N沉肘，拳从下往上打在$n的$l"
];
this.can_enables = ["unarmed"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        unarmed: 20
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: lv * 2.1,
            mz: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "空手夺",
        distime: 9000,
        mp: 18,
        release_time: 0,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，空手的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "空手收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

