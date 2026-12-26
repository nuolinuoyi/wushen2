/* 同袍刀（金·刀诀·同袍）—— 无衣关上没有一件完整的甲，刀刃砍缺了就拿骨头垫着，垫着垫着，刀便比甲还硬。 */
this.inherits(SKILL);
this.id = "tongpao_dao";
this.name = "同袍刀";
this.grade = 3;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "无衣关的刀不是名刀，是关前战死的旧卒留下的刀，一柄刀上往往有三四个人的手印，被血和沙磨得发亮。守关的人把这种刀法叫「同袍刀」：出刀时不觉得自己是一个人在挥刀，肩上像是搭着前头倒下那人的手，背后像是靠着后头补上来那人的背。一刀劈出，刀上带着一层「袍」气，袍气一层，人的刀势便沉一分、护身的架子也稳一分；刀锋落在敌手甲上，把甲缝一寸寸「裂」开，裂到三层，甲便不再是甲，只是挂在身上的一层碎铁。练到后来，披上袍气与人对砍，自己挨的刀倒像砍在旁人身上，而自己砍出去的每一刀，都有好几个人的力气叠在一处。";
this.xuanzhu_desc = "来历：无衣关关楼上的兵器架上，并排挂着四柄一模一样的缺口长刀，刀柄上各缠着半截旧布，四截旧布的颜色都不一样，却是一起磨白的。";
this.query_enable_prop = function (lv) {
    return { blade: { gj: Math.round(lv * 3.35), mz: Math.round(lv * 1.5), bj_per: Math.floor(lv / 90), add_bjsh_per: Math.floor(lv / 130), fy: Math.round(lv * 1.1) } };
};
const C = WORLD.COMBAT;
const PAO = "袍：肩上披着的同袍之气，每层攻击+3%、防御+3%，上限3层；「同袍」可将其尽数披出";
const LIE = "裂：甲缝被刀锋一寸寸剖开，每层防御-5%、减伤-3%，上限3层；「连营」可将其尽数劈碎";
function addPao(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "tp_pao", "袍", 3, { prop: { gj_per: 3, fy_per: 3 }, duration: 13000, desc: PAO });
    }
}
function addLie(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "tp_lie", "裂", 3, { prop: { fy_per: -5, diff_sh_per: -3 }, desc: LIE, duration: 12000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 45) addPao(me, 1);
        if (me.random(100) < 35) addLie(target, 1);
    }
};
this.pfm = {
    pijia: {
        name: "劈甲",
        distime: 8000, mp: 55, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N双手握刀，刀背在肩头一蹭，像借了谁的一把力气，斜斜朝$n甲缝里劈落——刀锋过处甲叶翻卷，裂开一道细缝——「劈甲」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + lv / 4800), attack_msg: "" });
            addLie(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "斜劈甲缝：造成约 115% 基础伤害并给目标叠 1 层【裂】。"; }
    },
    lianying: {
        name: "连营",
        distime: 15000, mp: 98, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "tp_lie");
            if (n < 2) { me.notify("甲未裂到两层，这一刀连不穿营。"); return false; }
            C.take(target, "tp_lie");
            me.send_room("<hic>$N刀势不停，顺着$n甲上那" + n + "道裂缝一路劈下，一刀接着一刀，像营火连着了营帐，火光一顶连着一顶往前推——「连营」！</hic>", target);
            for (let i = 0; i < 2 + n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.52 + n * 0.13 + lv / 6600), attack_msg: "" });
            }
            addPao(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【裂】≥2层：耗尽【裂】，连劈 2+层数 刀（每刀 52% + 每层 13% 伤害），劈毕自身凝 1 层【袍】。"; }
    },
    tongpao: {
        name: "同袍",
        distime: 24000, mp: 140, release_time: 480,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "tp_pao");
            if (n < 2) { me.notify("袍气未足两层，这一刀还借不到旁人的力气。"); return false; }
            C.take(me, "tp_pao");
            me.send_room("<hic>$N把肩头攒下的" + n + "层袍气尽数抖开，身后像站起了一排穿旧甲的影子；那些影子一齐抬手，握住$N握刀的那只手，一刀劈出，刀风沉得像整座关楼压了下来——「同袍」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.5 + n * 0.22 + lv / 4100), no_parry: true, attack_msg: "" });
            WORLD.XZ.buff(me, "xz_tongpao_st", "同袍", 10000, { gj_per: 22, fy_per: 20, diff_sh_per: 10 }, "同袍：同袍在侧，攻击+22%、防御+20%、减伤+10%");
            C.heal(me, Math.round(me.max_hp * 0.06));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【袍】≥2层：耗尽袍，一刀劈落（约 150% + 每层 22%，无视招架）；回复 6% 气血，10秒内攻击+22%、防御+20%、减伤+10%。"; }
    }
};