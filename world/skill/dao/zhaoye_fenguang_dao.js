/* 照夜分光刀（金·刀法·月痕）—— 灯照不到的地方，刀光替你照；照过之后，那道痕会留很久。 */
this.inherits(SKILL);
this.id = "zhaoye_fenguang_dao";
this.name = "照夜分光刀";
this.grade = 3;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "扶桑的鸟儿白日啄光，夜里便看不清东西，于是守夜的刀客想了个法子：刀刃磨得极薄，斜着映出日头余留在刀面上的那点光。刀光扫过，对手身上便会留下一道淡淡的「月痕」——不疼，却骗不过第二刀。「分光」便循着这些痕一路剖进去，痕越多，刀越多；「月蚀」则是把所有的痕一次点亮，令它们齐齐暗下去的那一瞬，正是刀落得最深的时候。";
this.xuanzhu_desc = "来历：扶桑日下滩的夜里，沙滩上常有细长的亮痕，白天去看却是空的；渔人说那是守夜人磨刀留下的光。";
this.query_enable_prop = function (lv) {
    return { blade: { gj: Math.round(lv * 3.35), mz: Math.round(lv * 1.5), bj_per: Math.floor(lv / 90), add_bjsh_per: Math.floor(lv / 135), str: Math.round(lv * 0.3) } };
};
const C = WORLD.COMBAT;
const YUEHEN = "月痕：刀光割下的淡痕，每层使「分光」多斩一刀、「月蚀」威力更高，上限3层";
function addYuehen(me, target, n) {
    if (!target || target.hp <= 0) return;
    for (let i = 0; i < (n || 1); i++) {
        WORLD.XZ.mark(target, "yuehen", "月痕", 3, YUEHEN);
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 35) {
        addYuehen(me, target, 1);
    }
};
this.pfm = {
    zhaoye: {
        name: "照夜",
        distime: 9000, mp: 55, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N刀锋一斜，把头顶漏下的一线天光接到刃上，反手一扫，那道光像灯一样照亮了$n半边身子——「照夜」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + lv / 5000), attack_msg: "" });
            addYuehen(me, target, 1);
            WORLD.XZ.buff(me, "xz_zhaoye_st", "照夜", 6000, { bj_per: 12, mz_per: 10 }, "照夜：刀光在目，暴击+12%、命中+10%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "借光一刀：造成伤害并在目标身上留 1 层【月痕】；6秒内暴击+12%、命中+10%。"; }
    },
    fenguang: {
        name: "分光",
        distime: 14000, mp: 80, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "yuehen");
            me.send_room("<hiy>$N顺着$n身上那" + (n > 0 ? n : 1) + "道若隐若现的月痕递刀，刀刃像分开一条光带似的，一折一折往里剖——「分光」！</hiy>", target);
            let cuts = 1 + Math.max(1, n);
            for (let i = 0; i < cuts; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.66 + lv / 6400 + (i === cuts - 1 && n >= 2 ? 0.18 : 0)), attack_msg: "" });
            }
            addYuehen(me, target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "循痕剖刀：按目标【月痕】层数连斩 1+max(1,层数) 刀（每刀 +64% 基础），末刀在层数≥2时 +18% 威力；斩后再留 1 层月痕。"; }
    },
    yueshi: {
        name: "月蚀",
        distime: 24000, mp: 110, release_time: 450,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "月痕");
            if (n < 1) { me.notify("月痕未落，点不亮这一瞬。"); return false; }
            me.send_room("<hiy>$N把刀横在身前，刀面吸尽了四下残光，$n身上那" + n + "道月痕猛地一亮，旋即齐齐暗下去——那一暗之间，刀已斫至——「月蚀」！</hiy>", target);
            target.remove_status("yuehen", true);
            C.hit(me, target, { gj: me.gj * (1.2 + n * 0.36 + lv / 4200), no_dodge: true, attack_msg: "" });
            if (target.hp > 0 && n >= 3) {
                target.add_status({ id: "xz_yueshi_busy", name: "蚀目", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n眼前一黑，像被那一下月蚀吞了半息光亮。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【月痕】≥1层：点亮并耗尽全部月痕，每层 +36% 威力且无视闪避；层数≥3时令目标忙乱 1.5 秒。"; }
    }
};