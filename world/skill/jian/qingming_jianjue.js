/* 青冥剑诀（绿·剑诀·青冥）—— 太微剑脉的第一课：先学会在剑上存一口气。 */
this.inherits(SKILL);
this.id = "qingming_jianjue";
this.name = "青冥剑诀";
this.grade = 1;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "太微观外门入门剑诀。剑走青冥薄暮之色，不求杀伐，只教人在每一剑里养一缕「剑意」。剑意满则剑气自生。";
this.xuanzhu_desc = "来历：据说是太微观开山祖师凌虚子在玉京峰观云海所悟——青冥者，天色将晓未晓也。";
this.query_enable_prop = function (lv) {
    return { sword: { mz: Math.round(lv * 0.8), gj: Math.round(lv * 1.1) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    wenlu: {
        name: "问路",
        distime: 6000, mp: 20, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N剑尖微斜，这一式「问路」并无杀意，只为探一探$n的门户虚实。</hic>", target);
            let sh = C.hit(me, target, { gj: me.gj * (0.9 + lv / 6000), attack_msg: "" });
            if (sh > 0) {
                WORLD.XZ.gain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
                me.send_room("<hig>$N剑尖一点即收，青冥剑意凝了一分。</hig>");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "试探的一剑，命中后凝聚1层【剑意】（上限9层）。"; }
    },
    sandie: {
        name: "三叠",
        distime: 12000, mp: 32, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N青冥剑光一叠三折，一剑未老一剑又起，层层剑气如涟漪荡向$n。</hic>", target);
            C.hits(me, target, 3, function (i) { return { gj: me.gj * (0.45 + lv / 7000) }; });
            if (target.hp > 0 || true) {
                WORLD.XZ.gain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "剑势三叠连斩，命中后会凝聚1层【剑意】。"; }
    }
};
