this.inherits(SKILL);
this.id = "sui_sheng";
this.name = "碎声";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "瓦碎的声音很脆。脆的东西，一听就知道中了。";
this.upgrade = "lian_luo";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手，几点东西扑向$n的$l",
    "$N袖口一翻，暗光直奔$n的$l"
];
this.can_enables = ["throwing"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        throwing: 30
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        throwing: {
            gj: CURVE(lv) * 1.500,
            mz: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "落雨",
        distime: 9000,
        mp: 22,
        release_time: 0,
        weapon_type: WEAPON_TYPE.THROWING,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，碎声的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "碎声收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

