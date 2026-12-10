this.inherits(SKILL);
this.id = "song_shou";
this.name = "松手";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "该松的时候松。松得早，力落空；松得晚，手腕折。";
this.upgrade = "wu_sheng_dang";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手一引，把$n的劲卸到一边",
    "$N架子不动，$n这一下撞在$W上，滑开了"
];
this.can_enables = ["parry"];
this.learn_condition = {
    max_mp: 800,
    skill: {
        parry: 80
    }
};
this.query_prop = function (lv) {
    return { zj: CURVE(lv) * 0.950 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: CURVE(lv) * 1.900,
            fy: CURVE(lv) * 1.045,
            bj_per: 4
        }
    };
};

this.pfm = {
    burst: {
        name: "不移",
        distime: 9000,
        mp: 26,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，松手的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "松手收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

