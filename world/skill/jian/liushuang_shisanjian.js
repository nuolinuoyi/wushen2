/* 流霜十三剑（绿·剑诀·流霜）—— 剑上带霜，先冻住对手的脚，再冻住他的命。 */
this.inherits(SKILL);
this.id = "liushuang_shisanjian";
this.name = "流霜十三剑";
this.grade = 1;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "北地剑客传下的十三式快剑，剑锋寒意浸骨。每一剑都在对手身上留下「寒霜」，霜重一层，身法便慢一分。";
this.xuanzhu_desc = "来历：朔风古道冻骨驿外的残碑上刻着前十二式，第十三式据说藏在霜天里。";
this.query_enable_prop = function (lv) {
    return { sword: { mz: Math.round(lv * 0.9), gj: Math.round(lv * 1.0), ds: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
function addFrost(t) {
    WORLD.XZ.mark(t, "frost_mark", "寒霜", 5, "寒霜入体：每层降低躲闪", { ds_per: -6 });
}
this.pfm = {
    hanzhi: {
        name: "寒枝",
        distime: 6000, mp: 20, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N剑走斜枝，剑脊贴地一掠而起，带起一片细碎冰屑，往$n的身上落去。</hic>", target);
            let sh = C.hit(me, target, { gj: me.gj * (0.95 + lv / 6000), attack_msg: "" });
            if (sh > 0) { addFrost(target); target.send_room("<hic>$n的衣甲上凝起一层薄霜。</hic>"); }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "斜挑一剑，命中后为对手叠加1层【寒霜】（每层-6%躲闪，上限5层）。"; }
    },
    dianshuang: {
        name: "点霜",
        distime: 9000, mp: 30, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let fm = C.count(target, "frost_mark");
            if (fm > 0) {
                me.send_room("<hic>$N剑尖连点，$n身上寒霜遇剑即凝——两枚冰棱凭空生出来，反刺其躯！</hic>", target);
                C.hits(me, target, 2, function () { return { gj: me.gj * (0.7 + lv / 6000) }; });
            } else {
                me.send_room("<hic>$N一剑点出，剑尖寒星一闪，直取$n眉心。</hic>", target);
                C.hit(me, target, { gj: me.gj * (1.15 + lv / 5000), attack_msg: "" });
            }
            if (target.hp > 0) addFrost(target);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "若目标身带【寒霜】则化霜为棱二连击，否则单体一击；命中后再叠1层【寒霜】。"; }
    }
};
