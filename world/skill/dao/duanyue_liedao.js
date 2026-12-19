/* 断岳裂地刀（蓝·刀法/格御·断岳）—— 一刀裂地，刀气过处甲胄如纸。 */
this.inherits(SKILL);
this.id = "duanyue_liedao";
this.name = "断岳裂地刀";
this.grade = 2;
this.can_enables = ["blade", "parry"];
this.lianxi_level = 1;
this.desc = "断岳刀法的进境。刀再重一分，便不止断人，还要裂地——刀风扫过，对手的护身甲胄被震出「破甲」之隙，防御一层薄过一层。";
this.xuanzhu_desc = "来历：赤梧山演武坪地上一道两丈长的新月形裂痕，据说是上一任山主试刀留下的。";
this.query_enable_prop = function (lv) {
    return {
        blade: { mz: Math.round(lv * 1.1), gj: Math.round(lv * 1.7), bj_per: Math.floor(lv / 90) },
        parry: { zj: Math.round(lv * 1.2), fy: Math.round(lv * 0.9) }
    };
};
const C = WORLD.COMBAT;
function addBreak(t) {
    WORLD.XZ.mark(t, "armor_break", "破甲", 5, "甲胄碎裂：每层降低防御", { fy_per: -8 });
}
this.pfm = {
    liedi: {
        name: "裂地",
        distime: 9000, mp: 50, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N一刀拄地，刀气贴着地面炸开，碎石迸溅如雨，$n身周的敌影也被震得东倒西歪。</hiy>", target);
            let list = WORLD.XZ.enemies(me, 3);
            for (let e of list) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.85 + lv / 5000), attack_msg: "" });
                if (e.hp > 0) addBreak(e);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "刀气裂地，攻击至多3名敌人并各叠1层【破甲】（每层-8%防御，上限5层）。"; }
    },
    hanyue: {
        name: "撼岳",
        distime: 8000, mp: 45, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "armor_break");
            me.send_room("<hiy>$N刀背横拍，正砸在$n甲胄碎裂之处——「撼岳」！</hiy>", target);
            let mul = 1.15 + n * 0.28 + lv / 5000;
            C.hit(me, target, { gj: me.gj * mul, no_parry: n >= 2, attack_msg: "" });
            if (target.hp > 0 && n > 0) addBreak(target);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "对身带【破甲】的目标每层追加28%威力，并令破甲更重一层；破甲≥2层时无法招架。"; }
    }
};
