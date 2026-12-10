this.inherits(SKILL);
this.id = "guan_men_dao";
this.name = "关门刀";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "关门之前把该劈的劈完。门一合，就来不及了。";
this.upgrade = "dao_gui_qiao";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N一刀从肩上落下来，砍向$n的$l",
    "$N压腕，$W贴着砂面削过去，抹向$n的$l"
];
this.can_enables = ["blade"];
this.learn_condition = {
    max_mp: 800,
    skill: {
        blade: 80
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.950 };
};
this.query_enable_prop = function (lv) {
    return {
        blade: {
            gj: CURVE(lv) * 1.900,
            mz: CURVE(lv) * 1.045,
            bj_per: 4
        }
    };
};

this.pfm = {
    burst: {
        name: "断口",
        distime: 9000,
        mp: 26,
        release_time: 0,
        weapon_type: WEAPON_TYPE.BLADE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，关门刀的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "关门刀收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

