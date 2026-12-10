this.inherits(SKILL);
this.id = "chu_qiao_wu_sheng";
this.name = "出鞘无声";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "拔剑不响。响的那一下，是剑进肉的声音。";
this.upgrade = "wu_zi_jian";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N把$W横在身前，脚下不丁不八，照着$n的$l递过去",
    "$N侧身，$W顺着砂面滑出去，落在$n的$l"
];
this.can_enables = ["sword"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        sword: 30
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        sword: {
            gj: CURVE(lv) * 1.500,
            mz: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "一线",
        distime: 9000,
        mp: 22,
        release_time: 0,
        weapon_type: WEAPON_TYPE.SWORD,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，出鞘无声的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "出鞘无声收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

