this.inherits(SKILL);
this.id = "bu_dong";
this.name = "不动";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "不动如山。山不挡风，风自己绕。";
this.upgrade = "";

this.attack_actions = [
    "$N抬手一引，把$n的劲卸到一边",
    "$N架子不动，$n这一下撞在$W上，滑开了"
];
this.can_enables = ["parry"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        parry: 20
    }
};
this.query_prop = function (lv) {
    return { zj: lv * 1.1 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: lv * 2.1,
            fy: lv * 0.3,
            bj_per: 2
        }
    };
};

this.pfm = {
    burst: {
        name: "不移",
        distime: 9000,
        mp: 18,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，不动的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "不动收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};

