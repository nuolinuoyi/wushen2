/* 太上不争经（橙·格御·不争）—— 夫唯不争，故天下莫能与之争；不是不敢争，是争到后来，发现那个「不争」的人最难扳倒。 */
this.inherits(SKILL);
this.id = "taishang_buzheng_jing";
this.name = "太上不争经";
this.grade = 5;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.learn_condition = { skill: { parry: 2800 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_4500")) {
        me.notify("<hir>经卷极薄，翻开却极重，卷首写着「上善若水」四字，墨色淡得像要化开。末页一行小字：「四千五百问心未过者，一争便满盘皆输。」你把经卷合上，心口竟有些发紧。</hir>");
        return false;
    }
    return true;
};
this.desc = "天律台上的旧经里夹着一卷没有署名的薄册，讲的不是怎么赢人，是怎么不赢人。写经的人说：天下最难扳倒的不是最硬的那块石头，是水——水从不争道，遇石绕石，遇弯随弯，可千年万年过去，石头被磨圆了，水还在。这路格御之法只有一个「不争」：来招打在臂上，不硬接，顺着一卸，卸下去的那一分劲便化成自己的一层「不争」；不争叠起，身周便像浮着一层温水，你怎么打，他都只晃一晃。「不争」是立起一团水影，把来势尽数兜住再原样送回去；「守拙」是把攒下的不争一层层沉进丹田，换一口回魂的气；而「大直若屈」最不讲理——对手以为他只会闪、只会卸、只会往回送的时候，他忽然不再退了，弯了半天的脊背直起来，一肩撞回，把攒了许多年的不动如出一辙地还给对手。";
this.xuanzhu_desc = "来历：天律台律门前的石阶被雨水滴了几百年，滴出一排浅浅的窝；每个窝里都盛着一点清水，清得能照见人的脸。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 2.6), fy: Math.round(lv * 2.3), max_hp: Math.round(lv * 40), diff_sh_per: Math.floor(lv / 58), diff_downside_per: Math.floor(lv / 66) } };
};
const C = WORLD.COMBAT;
const BU = "不争：每层防御+5%、招架+4%、减伤+3%，上限3层；「守拙」「大直若屈」可将其尽数化出";
function addBu(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "buzheng", "不争", 3, { prop: { fy_per: 5, zj_per: 4, diff_sh_per: 3 }, duration: 16000, desc: BU });
    }
}
this.on_parry_over = function (me, attacker, par) {
    if (!par || !par.is_parry || !this.is_enable(me)) return;
    if (me.random(100) < 60) addBu(me, 1);
    if (attacker && attacker.hp > 0 && me.random(100) < 25) {
        me.send_room("<hio>$N顺着来势一卸，卸下的那一分劲自己拐了个弯，轻轻弹回$n腕上——不争不是白受的。</hio>", attacker);
        C.hit(me, attacker, { gj: me.gj * (0.3 + me.query_skill(this.id, 0) / 15000), attack_msg: "" });
        if (attacker.hp <= 0) C.killCheck(me, attacker);
    }
};
this.pfm = {
    buzheng: {
        name: "不争",
        distime: 14000, mp: 85, release_time: 350, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N双臂自然垂下，不架也不挡，只在身周浮起一层淡淡的、像温水一样的气；气一漾开，四下的来风都像被吞了进去——「不争」。</hio>", target);
            WORLD.XZ.buff(me, "xz_buzheng_st", "不争", 12000, { fy_per: 30, zj_per: 24, diff_sh_per: 18 }, "不争：防御+30%、招架+24%、减伤+18%");
            me.set_temp("reflect", { pct: 0.26, id: "xz_buzheng_fs" }, 12000);
            addBu(me, 1);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "12秒内防御+30%、招架+24%、减伤+18%，并反震 26% 所受伤害；同时凝 1 层【不争】。战斗内外皆可用。"; }
    },
    shouzhuo: {
        name: "守拙",
        distime: 16000, mp: 110, release_time: 380, use_type: 2,
        use: function (me, target, lv) {
            let n = C.count(me, "buzheng");
            if (n < 1) { me.notify("不争未起，拙无可守。"); return false; }
            C.take(me, "buzheng");
            me.send_room("<hio>$N把攒下的" + n + "层不争缓缓往丹田里一沉，沉到底时，浑身气机像被人重新理了一遍，那些缠在身上的伤痛与滞气，都被这一沉化开了——「守拙」。</hio>", target);
            me.clear_downside(true);
            C.heal(me, Math.round(me.max_hp * 0.045 * n));
            WORLD.XZ.buff(me, "xz_shouzhuo_st", "守拙", 12000, { fy_per: 20 + n * 5, zj_per: 16 + n * 3, diff_sh_per: 12, diff_downside_per: 100 }, "守拙：大巧若拙，防御、招架、减伤俱升，且免疫负面状态");
            me.set_temp("reflect", { pct: 0.1 + 0.06 * n, id: "xz_shouzhuo_fs" }, 12000);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【不争】≥1层：耗尽不争，驱散自身全部负面状态，回复 4.5%×层数 气血；12秒内免疫负面、防御+20%+5%×层数、招架+16%+3%×层数、减伤+12%，并反震 10%+6%×层数 所受伤害。战斗内外皆可用。"; }
    },
    dazhi_ruoqu: {
        name: "大直若屈",
        distime: 30000, mp: 200, release_time: 550,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "buzheng");
            if (n < 2) { me.notify("不争未积两层，这一肩还撞不出去。"); return false; }
            C.take(me, "buzheng");
            me.send_room("<hio>$N退了半步，脊背弯下去，弯得像一根被压了许久的竹；$n以为他又要卸，招式递老，$N却忽然直起腰来，弯下去的那股劲顺着脊梁一路弹直，肩膀重重撞在$n胸口——「大直若屈」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + n * 0.36 + lv / 3600), no_dodge: true, no_parry: true, attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_dazhi_debuff", "屈", 6000, { fy_per: -20, mz_per: -18, ds_per: -12 }, "屈：被那一肩撞得脊背发麻，防御、命中、闪避俱降");
            C.heal(me, Math.round(me.max_hp * 0.03 * n));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【不争】≥2层：耗尽不争，一肩撞出（每层 +36% 威力，无视闪避与招架），回复 3%×层数 气血；命中后 6 秒目标防御-20%、命中-18%、闪避-12%。"; }
    }
};