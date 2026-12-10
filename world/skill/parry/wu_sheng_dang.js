this.inherits(SKILL);
this.id = "wu_sheng_dang";
this.name = "无声挡";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "挡完了没有声音。没有声音，对面就不知道自己中了没有。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手一引，把$n的劲卸到一边",
    "$N架子不动，$n这一下撞在$W上，滑开了"
];
this.can_enables = ["parry"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        parry: 200
    }
};
this.query_prop = function (lv) {
    return { zj: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: CURVE(lv) * 2.300,
            fy: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "不移",
        distime: 9000,
        mp: 30,
        release_time: 0,
        weapon_type: WEAPON_TYPE.NONE,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，无声挡的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "无声挡收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

