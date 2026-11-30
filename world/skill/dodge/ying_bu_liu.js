this.inherits(SKILL);
this.id = "ying_bu_liu";
this.name = "影不留";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "人走了，影子还留在原地。看影子的人，就慢了半拍。";
this.upgrade = "";

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        dodge: 20
    }
};
this.query_prop = function (lv) {
    return { ds: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: lv * 2.1,
            mz: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "残影",
        distime: 9000,
        mp: 18,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，影不留的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "影不留收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

