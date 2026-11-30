this.inherits(SKILL);
this.id = "wuzi_hen";
this.name = "无字·痕";
this.grade = 6;
this.type = SKILL_TYPES.SKILL;
this.desc = "没有招式，只有一道痕。痕在哪里，刀就在哪里。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N一刀从肩上落下来，砍向$n的$l",
    "$N压腕，$W贴着砂面削过去，抹向$n的$l"
];
this.can_enables = ["blade"];
this.learn_condition = {
    max_mp: 5000,
    skill: {
        blade: 500
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 1.400 };
};
this.query_enable_prop = function (lv) {
    return {
        blade: {
            gj: CURVE(lv) * 2.800,
            mz: CURVE(lv) * 1.540,
            bj_per: 6
        }
    };
};

this.pfm = {
    burst: {
        name: "断口",
        distime: 9000,
        mp: 34,
        release_time: 0,
        weapon_type: WEAPON_TYPE.BLADE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，无字·痕的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.22 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "无字·痕收式一击，无法招架，伤害约为平击的 2.2 倍。";
        }
    }
};

