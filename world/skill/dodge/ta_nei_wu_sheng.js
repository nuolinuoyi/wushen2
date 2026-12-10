this.inherits(SKILL);
this.id = "ta_nei_wu_sheng";
this.name = "塔内无声";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "塔里很静。静到能听见自己心跳，那就说明走对了。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        dodge: 200
    }
};
this.query_prop = function (lv) {
    return { ds: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: CURVE(lv) * 2.300,
            mz: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "残影",
        distime: 9000,
        mp: 30,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，塔内无声的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "塔内无声收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

