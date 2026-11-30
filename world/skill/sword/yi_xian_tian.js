this.inherits(SKILL);
this.id = "yi_xian_tian";
this.name = "一线天";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "抬头只看见一条缝。剑走的就是那条缝。";
this.upgrade = "wuzi_bai";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N把$W横在身前，脚下不丁不八，照着$n的$l递过去",
    "$N侧身，$W顺着砂面滑出去，落在$n的$l"
];
this.can_enables = ["sword"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        sword: 200
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        sword: {
            gj: CURVE(lv) * 2.300,
            mz: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "一线",
        distime: 9000,
        mp: 30,
        release_time: 0,
        weapon_type: WEAPON_TYPE.SWORD,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，一线天的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "一线天收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

