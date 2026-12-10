this.inherits(SKILL);
this.id = "luo_jie";
this.name = "落阶";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "踩在台阶边上落，不出声。出声，上面的人就听见了。";
this.upgrade = "ta_nei_wu_sheng";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 800,
    skill: {
        dodge: 80
    }
};
this.query_prop = function (lv) {
    return { ds: CURVE(lv) * 0.950 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: CURVE(lv) * 1.900,
            mz: CURVE(lv) * 1.045,
            bj_per: 4
        }
    };
};

this.pfm = {
    burst: {
        name: "残影",
        distime: 9000,
        mp: 26,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，落阶的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "落阶收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

