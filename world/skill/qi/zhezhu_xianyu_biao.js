/* 折竹衔羽镖（蓝·器诀·归羽）—— 竹枝折了还能接上，飞出袖口的镖，也总会自己找回来。 */
this.inherits(SKILL);
this.id = "zhezhu_xianyu_biao";
this.name = "折竹衔羽镖";
this.grade = 2;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "昆吾山下多的是空心老竹，山里孩子从小拿竹节削镖，站在溪边对着水面练。练到后来，出手的镖像一只衔走了又飞回来的鸟：镖出去时是「衔羽」，在对手身上叼回一口寒气；飞回来时搭上下一枚，就是「折竹」——竹虽折，力未断，连本带利一起还回去。打这路镖的人不贪一镖之快，贪的是那口总是回到手里的力道。";
this.xuanzhu_desc = "来历：昆吾山废炉坪边倒着一截雷劈过的老竹，竹节里嵌着七枚锈透的镖，每一枚都朝着同一个方向。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 2.5), mz: Math.round(lv * 1.35), bj_per: Math.floor(lv / 120), ds: Math.round(lv * 0.5) } };
};
const C = WORLD.COMBAT;
const GUIYU = "归羽：每层使「折竹」多出一镖，并使下一招暴击+5%，上限2层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 30) {
        C.selfStack(me, "guiyu", "归羽", 2, { prop: { bj_per: 5 }, duration: 14000, desc: GUIYU });
    }
};
this.pfm = {
    xianyu: {
        name: "衔羽",
        distime: 7000, mp: 30, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N二指在袖口一捻，抽出一枚薄如羽片的竹镖，手腕一抖，镖已贴着风钻向$n肩头——「衔羽」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5200), attack_msg: "" });
            C.selfStack(me, "guiyu", "归羽", 2, { prop: { bj_per: 5 }, duration: 14000, desc: GUIYU });
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_xianyu", "衔羽", 5000, { mz_per: -10 }, "衔羽：肩上羽寒未散，命中-10%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一镖试探：造成伤害，凝 1 层【归羽】，并令目标命中-10%（5秒）。"; }
    },
    zhezhu: {
        name: "折竹",
        distime: 13000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "guiyu");
            if (n < 1) { me.notify("归羽未回，竹镖折不出第二段。"); return false; }
            C.take(me, "guiyu");
            me.send_room("<hic>$N把袖中所有的竹镖一并扣在指间，最前面那一枚在半空一折，后面几枚顺着折势接上，像一截被劈开的老竹又合回原样——「折竹」！</hic>", target);
            let cnt = 1 + n;
            for (let i = 0; i < cnt; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.62 + n * 0.16 + lv / 6000), no_dodge: i === cnt - 1, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【归羽】≥1层：耗尽归羽，连出 1+层数 枚镖（每枚 +16% 威力），末镖无视闪避。"; }
    }
};