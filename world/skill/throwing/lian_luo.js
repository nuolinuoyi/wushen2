this.inherits(SKILL);
this.id = "lian_luo";
this.name = "连落";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "一片接一片往下落。抬头的人，脸上全是。";
this.upgrade = "wa_jin";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手，几点东西扑向$n的$l",
    "$N袖口一翻，暗光直奔$n的$l"
];
this.can_enables = ["throwing"];
this.learn_condition = {
    max_mp: 800,
    skill: {
        throwing: 80
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.950 };
};
this.query_enable_prop = function (lv) {
    return {
        throwing: {
            gj: CURVE(lv) * 1.900,
            mz: CURVE(lv) * 1.045,
            bj_per: 4
        }
    };
};

this.pfm = {
    burst: {
        name: "落雨",
        distime: 9000,
        mp: 26,
        release_time: 0,
        weapon_type: WEAPON_TYPE.THROWING,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，连落的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "连落收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

