this.inherits(SKILL);
this.id = "xing_chen";
this.name = "星沉";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "气沉下去，像星落进砂里。落得越深，起得越猛。";
this.upgrade = "duan_xi";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N气息一沉，掌上裹着一层闷劲，压向$n的$l",
    "$N吐出一口长气，气随掌走，撞向$n的$l"
];
this.can_enables = ["force"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        force: 30
    }
};
this.query_prop = function (lv) {
    return { max_mp: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        force: {
            max_mp: CURVE(lv) * 1.500,
            gj: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "沉星",
        distime: 9000,
        mp: 22,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，星沉的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "星沉收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

