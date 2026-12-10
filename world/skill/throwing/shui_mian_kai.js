this.inherits(SKILL);
this.id = "shui_mian_kai";
this.name = "水面开";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "石子落下去，水面开一圈。圈散完了，事情也完了。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手，几点东西扑向$n的$l",
    "$N袖口一翻，暗光直奔$n的$l"
];
this.can_enables = ["throwing"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        throwing: 200
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        throwing: {
            gj: CURVE(lv) * 2.300,
            mz: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "落雨",
        distime: 9000,
        mp: 30,
        release_time: 0,
        weapon_type: WEAPON_TYPE.THROWING,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，水面开的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "水面开收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

