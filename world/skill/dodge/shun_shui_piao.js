this.inherits(SKILL);
this.id = "shun_shui_piao";
this.name = "顺水漂";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "不划，也不站，顺着水走。水把你送到哪儿，就在哪儿上岸。";
this.upgrade = "luo_an";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        dodge: 30
    }
};
this.query_prop = function (lv) {
    return { ds: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: CURVE(lv) * 1.500,
            mz: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "残影",
        distime: 9000,
        mp: 22,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，顺水漂的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "顺水漂收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

