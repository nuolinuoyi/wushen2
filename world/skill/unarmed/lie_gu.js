this.inherits(SKILL);
this.id = "lie_gu";
this.name = "裂骨";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "掌落在骨头上，声音是脆的。脆的那一声之后，人才软。";
this.upgrade = "kong_shan";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N上前半步，一掌推向$n的$l",
    "$N沉肘，拳从下往上打在$n的$l"
];
this.can_enables = ["unarmed"];
this.learn_condition = {
    max_mp: 800,
    skill: {
        unarmed: 80
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.950 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: CURVE(lv) * 1.900,
            mz: CURVE(lv) * 1.045,
            bj_per: 4
        }
    };
};

this.pfm = {
    burst: {
        name: "空手夺",
        distime: 9000,
        mp: 26,
        release_time: 0,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，裂骨的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "裂骨收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

