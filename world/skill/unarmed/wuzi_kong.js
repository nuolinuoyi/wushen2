this.inherits(SKILL);
this.id = "wuzi_kong";
this.name = "无字·空";
this.grade = 6;
this.type = SKILL_TYPES.SKILL;
this.desc = "拳到最后是空的。空里头没有东西，所以什么都能装。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N上前半步，一掌推向$n的$l",
    "$N沉肘，拳从下往上打在$n的$l"
];
this.can_enables = ["unarmed"];
this.learn_condition = {
    max_mp: 5000,
    skill: {
        unarmed: 500
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 1.400 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: CURVE(lv) * 2.800,
            mz: CURVE(lv) * 1.540,
            bj_per: 6
        }
    };
};

this.pfm = {
    burst: {
        name: "空手夺",
        distime: 9000,
        mp: 34,
        release_time: 0,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，无字·空的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.22 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "无字·空收式一击，无法招架，伤害约为平击的 2.2 倍。";
        }
    }
};

