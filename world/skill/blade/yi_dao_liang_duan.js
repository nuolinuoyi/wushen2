this.inherits(SKILL);
this.id = "yi_dao_liang_duan";
this.name = "一刀两断";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "只一刀。第二刀是多余，多余的就叫不利索。";
this.upgrade = "shou_dao";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N一刀从肩上落下来，砍向$n的$l",
    "$N压腕，$W贴着砂面削过去，抹向$n的$l"
];
this.can_enables = ["blade"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        blade: 30
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        blade: {
            gj: CURVE(lv) * 1.500,
            mz: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "断口",
        distime: 9000,
        mp: 22,
        release_time: 0,
        weapon_type: WEAPON_TYPE.BLADE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，一刀两断的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "一刀两断收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

