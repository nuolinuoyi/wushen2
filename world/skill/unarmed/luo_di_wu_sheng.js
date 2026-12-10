this.inherits(SKILL);
this.id = "luo_di_wu_sheng";
this.name = "落地无声";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "摔下去连响都没有。没有响，才是摔对了。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N上前半步，一掌推向$n的$l",
    "$N沉肘，拳从下往上打在$n的$l"
];
this.can_enables = ["unarmed"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        unarmed: 200
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: CURVE(lv) * 2.300,
            mz: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "空手夺",
        distime: 9000,
        mp: 30,
        release_time: 0,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，落地无声的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "落地无声收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

