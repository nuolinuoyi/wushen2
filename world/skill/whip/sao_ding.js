this.inherits(SKILL);
this.id = "sao_ding";
this.name = "扫定";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "扫完了，鞭子盘在手里。地上干净得像没人来过。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N手腕一抖，$W抽在半空，末梢落在$n的$l",
    "$N绕了一圈，$W从背后卷向$n的$l"
];
this.can_enables = ["whip"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        whip: 200
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        whip: {
            gj: CURVE(lv) * 2.300,
            mz: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "缠尾",
        distime: 9000,
        mp: 30,
        release_time: 0,
        weapon_type: WEAPON_TYPE.WHIP,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，扫定的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "扫定收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

