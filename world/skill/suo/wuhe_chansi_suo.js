/* 无何缠丝索（橙·索诀·缠丝）—— 无何乡什么都没有，唯独空井边缠着一团极细的白丝，谁也说不清是丝缠住了乡，还是乡缠住了丝。 */
this.inherits(SKILL);
this.id = "wuhe_chansi_suo";
this.name = "无何缠丝索";
this.grade = 5;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.learn_condition = { skill: { whip: 4100 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_6900")) {
        me.notify("<hir>索谱的每一页之间都夹着一根极细的白丝，翻一页，丝便缠上指头一圈；翻到末页，指头已被缠得发白。页末小字：「六千九百问心未过，丝未归乡，缠得住手，缠不住心。」</hir>");
        return false;
    }
    return true;
};
this.desc = "无何乡空井的井口，缠着一团不知从何而来的白丝，细得几乎看不见，却结实得出奇；曾有人试着扯过，一扯，丝没断，人的手腕反被缠上三圈，越挣越紧。后来有使索的人路过，在井边坐了七天，才看明白这团丝的脾气：你不去扯它，它便松松垂着，谁经过就搭谁一下；你一扯，它就收紧，收得比你的力气还快。这路索法便从井口的丝里学来：起手「引丝」索头飘出去不缠人，只轻轻搭在对手腕上，搭上一层「丝」意；丝意叠两层，再出「缠枝」——索身一抖，白丝顺着对手手臂一路缠到肩头，缠得对手抬不起手，自己也借那一缠之力腾身贴近，索梢反抽而回；丝意叠三层，一记「作茧」把对手连人带兵刃缠成一枚白茧，茧中虽听得见动静，手脚却一时不听使唤；丝意满三、缠意满四，最后一招「破茧」，白丝自茧上寸寸崩散，丝气如雪般炸开，茧破了，里头的人却再站不稳。";
this.xuanzhu_desc = "来历：无何乡空井井沿缠着一小团白丝，扯之不断，触手温软；把它托在掌心，丝头会自己往指缝里钻，钻到一半又停住，像在等什么。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 5.65), mz: Math.round(lv * 2.5), bj_per: Math.floor(lv / 56), add_bjsh_per: Math.floor(lv / 94), str: Math.round(lv * 0.46), fy: Math.round(lv * 1.0) } };
};
const C = WORLD.COMBAT;
const SI = "丝：索头搭在对手腕上的一层白丝，每层攻击+4%、命中+2%，上限3层；「缠枝」「作茧」「破茧」可将其化出";
const CHAN = "缠：被白丝缠住的一层缠意，每层普攻速度-4%、闪避-3%、防御-2%，上限4层；「缠枝」需2层，「作茧」需3层，「破茧」需4层";
function addSi(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wh_si", "丝", 3, { prop: { gj_per: 4, mz_per: 2 }, duration: 14000, desc: SI });
    }
}
function addChan(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "wh_chan", "缠", 4, { prop: { gjsd_per: -4, ds_per: -3, fy_per: -2 }, desc: CHAN, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 44) addSi(me, 1);
        if (me.random(100) < 36) addChan(target, 1);
    }
};
this.pfm = {
    yinsi: {
        name: "引丝",
        distime: 8000, mp: 82, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N长索一抖，索头飘出去却不缠人，只在$n腕上轻轻一搭即走，像井口那团白丝不经意拂了一拂——「引丝」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.14 + lv / 4300), attack_msg: "" });
            addSi(me, 1);
            addChan(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索头轻搭：造成约 114% 基础伤害，自身凝 1 层【丝】，目标叠 1 层【缠】。"; }
    },
    chanzhi: {
        name: "缠枝",
        distime: 16000, mp: 130, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let c = C.count(target, "wh_chan");
            if (c < 2) { me.notify("缠意未叠两层，这一抖缠不上去。"); return false; }
            C.take(target, "wh_chan");
            let s = C.count(me, "wh_si");
            if (s > 0) C.take(me, "wh_si");
            me.send_room("<hio>$N索身一抖，白丝顺着$n手臂一路缠到肩头，缠得$n抬不起手；$N借那一缠之力腾身贴近，索梢却已反抽而回，正抽在$n背上——「缠枝」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.5 + c * 0.28 + s * 0.16 + lv / 4100), no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_chanzhi_busy", name: "缠臂", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n一条胳膊被白丝缠得抬不起来，另一只手也跟着慢了半拍。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【缠】≥2层：耗尽缠（并耗尽自身【丝】），白丝缠臂并反抽一索（无视闪避，约 150% + 缠每层 28% + 丝每层 16%），目标忙乱 1.5 秒。"; }
    },
    zuojian: {
        name: "作茧",
        distime: 25000, mp: 185, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let c = C.count(target, "wh_chan");
            if (c < 3) { me.notify("缠意未足三层，结不成茧。"); return false; }
            C.take(target, "wh_chan");
            me.send_room("<hio>$N长索一圈圈绕上去，白丝自索上溢出，越缠越厚，片刻间把$n连人带兵刃缠成一枚白茧；茧里听得见闷闷的挣动声，手脚却是动不得了——「作茧」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.65 + c * 0.3 + lv / 3800), no_parry: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_zuojian_busy", name: "白茧", duration: 2400, is_busy: true, no_diff: true, override: 2, start_msg: "$n被层层白丝缠成一枚茧，越挣越紧，一时竟连气都喘得短了。" });
                C.dot(target, me, { id: "wh_zuojian_dot", name: "缠紧", dmg: Math.round(me.gj * (0.24 + c * 0.05)), count: 3, every: 2000, desc: "缠紧：白丝寸寸收紧，气血不畅，持续受损", tick_msg: "$n身上那枚茧又紧了一分，被勒处涨得发麻。" });
                WORLD.XZ.debuff(target, "xz_zuojian_debuff", "作茧", 9000, { fy_per: -18, ds_per: -18, gjsd_per: -12 }, "作茧：身陷白茧，防御-18%、闪避-18%、普攻速度-12%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【缠】≥3层：耗尽缠，缠茧困敌（无视招架，约 165% + 每层 30%），目标忙乱 2.4 秒；6秒内每 2 秒受缠伤（每跳约 24% 攻单位 + 每层 5%）；9秒内防御-18%、闪避-18%、普攻速度-12%。"; }
    },
    pojiang: {
        name: "破茧",
        distime: 34000, mp: 255, release_time: 660,
        use: function (me, target, lv) {
            if (!target) return false;
            let c = C.count(target, "wh_chan");
            let s = C.count(me, "wh_si");
            if (c < 4 || s < 3) { me.notify("缠未满四层、丝未满三层，这茧破不开。"); return false; }
            C.take(target, "wh_chan");
            C.take(me, "wh_si");
            me.send_room("<hio>$N把索梢往怀里一收，$n身上那枚白茧随之绷紧；茧壳上先裂开一线，继而寸寸崩散，白丝如雪般炸开，丝气混着索劲向四面席卷——茧破了，里头的人却像被抽去了骨头，再站不稳——「破茧」！</hio>", target);
            let base = 2.2 + c * 0.34 + s * 0.26 + lv / 3100;
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                if (e === target) C.hit(me, e, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
                else C.hit(me, e, { gj: me.gj * base * 0.52, no_dodge: true, attack_msg: "" });
            }
            WORLD.XZ.buff(me, "xz_pojiang_st", "破茧", 10000, { gj_per: 30, bj_per: 24, mz_per: 18, ds_per: 14 }, "破茧：丝气归身，攻击+30%、暴击+24%、命中+18%、闪避+14%");
            C.heal(me, Math.round(me.max_hp * 0.07));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【缠】=4层且自身【丝】=3层：尽数耗尽，破茧一炸，必暴、无视闪避与招架（约 220% + 缠每层 34% + 丝每层 26%），至多 3 名敌人受 52% 波及（无视闪避）；回复 7% 气血，10秒内攻击+30%、暴击+24%、命中+18%、闪避+14%。"; }
    }
};