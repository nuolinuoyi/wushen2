this.inherits(SKILL);
this.id = "chen_sha";
this.name = "沉砂";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "砂沉下去，刀也跟着沉。沉的刀不好起，一起来就重。";
this.upgrade = "sha_jing";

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
            me.send_room("<hiy>$N气息一变，沉砂的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "沉砂收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

