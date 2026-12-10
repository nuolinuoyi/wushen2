this.inherits(SKILL);
this.id = "mi_wu_sheng_xi";
this.name = "无声息";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "站着的时候连呼吸都听不见。听见了的人，都死了。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N气息一沉，掌上裹着一层闷劲，压向$n的$l",
    "$N吐出一口长气，气随掌走，撞向$n的$l"
];
this.can_enables = ["force"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        force: 200
    }
};
this.query_prop = function (lv) {
    return { max_mp: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        force: {
            max_mp: CURVE(lv) * 2.300,
            gj: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "沉星",
        distime: 9000,
        mp: 30,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，无声息的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "无声息收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

