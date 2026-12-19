/* 昆仑镇阙诀（橙·格御·阙势）—— 阙是门上缺的那一块；门缺了，才要有人拿自己的脊梁去堵。 */
this.inherits(SKILL);
this.id = "kunlun_zhenque_jue";
this.name = "昆仑镇阙诀";
this.grade = 5;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.learn_condition = { skill: { parry: 2400 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_3500")) {
        me.notify("<hir>诀册只有薄薄七页，每一页都印着同一个掌形，像是有人在扉页上按了七回才按成。页脚一行蝇头小楷：「三千五百问心未过者，阙不可镇，镇则自折。」你合上册子，腕上发沉。</hir>");
        return false;
    }
    return true;
};
this.desc = "昆吾山旧关隘的正门缺了一角，砖石补了不知多少回，补上去的总不如原来的合缝。守关的老兵说，缺了的那一块不必再找石头去补——人往那儿一站，就是那一块。这部诀法是一路守字诀：每一回把来招实打实接在臂上、肩上，便在心里立起一重「阙势」；阙势立起，人便像一道嵌进门框里的石楔，越站越稳。来招越猛，「镇阙」立得越牢；等到对手以为你只会守时，一记「折冲」把攒下的阙势整个撞回去，坚硬的原来不是石头，是一直没出手的那个人；而「如阙」一立，风吹不进、雨打不湿，身前一尺便是关隘的门槛。";
this.xuanzhu_desc = "来历：昆吾旧关缺了一角的门框内沿，有一道被肩膀磨出来的浅槽，槽口的石头比别处都亮，亮得能照出人影。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 2.4), fy: Math.round(lv * 2.1), max_hp: Math.round(lv * 36), diff_sh_per: Math.floor(lv / 62), diff_downside_per: Math.floor(lv / 70) } };
};
const C = WORLD.COMBAT;
const QUESHI = "阙势：每层防御+5%、招架+4%，上限3层；「折冲」可将其尽数撞出";
function addQue(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "queshi", "阙势", 3, { prop: { fy_per: 5, zj_per: 4 }, duration: 16000, desc: QUESHI });
    }
}
this.on_parry_over = function (me, attacker, par) {
    if (!par || !par.is_parry || !this.is_enable(me)) return;
    if (me.random(100) < 55) addQue(me, 1);
    if (attacker && attacker.hp > 0 && me.random(100) < 30) {
        me.send_room("<hio>$N肩头一沉，顺着来势把那一招卸偏半尺，反手一肘顶回$n肋下——镇阙暗劲。</hio>", attacker);
        C.hit(me, attacker, { gj: me.gj * (0.32 + me.query_skill(this.id, 0) / 16000), attack_msg: "" });
        if (attacker.hp <= 0) C.killCheck(me, attacker);
    }
};
this.pfm = {
    zhenque: {
        name: "镇阙",
        distime: 14000, mp: 80, release_time: 350, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N双脚分开与肩同宽，脊背抵着身后虚无的门框缓缓沉下去，双肘护在胸前，像一块嵌进门洞里的楔石——「镇阙」。</hio>");
            WORLD.XZ.buff(me, "xz_zhenque_st", "镇阙", 12000, { fy_per: 32, zj_per: 26, diff_sh_per: 20 }, "镇阙：防御+32%、招架+26%、减伤+20%");
            me.set_temp("reflect", { pct: 0.25, id: "xz_zhenque" }, 12000);
            addQue(me, 1);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "12秒内防御+32%、招架+26%、减伤+20%，并反震 25% 所受伤害；同时凝 1 层【阙势】。战斗内外皆可用。"; }
    },
    zhechong: {
        name: "折冲",
        distime: 16000, mp: 110, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "queshi");
            if (n < 1) { me.notify("阙势未立，这股劲撞不出去。"); return false; }
            C.take(me, "queshi");
            me.send_room("<hio>$N一直护在胸前的双肘骤然前突，像一道关了许久的门猛地推开；攒下的" + n + "重阙势顺着这一推尽数撞在$n身上——「折冲」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + n * 0.36 + lv / 4000), no_dodge: n >= 2, no_parry: true, attack_msg: "" });
            if (n >= 2) C.heal(me, Math.round(me.max_hp * 0.03 * n));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【阙势】≥1层：耗尽阙势，每层 +36% 威力且无视招架；层数≥2时无视闪避并回复 3%×层数 气血。"; }
    },
    ruque: {
        name: "如阙",
        distime: 30000, mp: 130, release_time: 450, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N缓缓阖眼，两臂在身前交叠成一道门的样子；风到此处折向，声到此处低落，身前一尺之地，仿佛真成了一道谁也迈不过去的门槛——「如阙」。</hio>");
            me.set_temp("reflect", { pct: 0.2, id: "xz_ruque" }, 10000);
            WORLD.XZ.buff(me, "xz_ruque_st", "如阙", 10000, { diff_downside_per: 100, diff_sh_per: 18, fy_per: 24, zj_per: 18 }, "如阙：免疫负面状态、减伤+18%、防御+24%、招架+18%，反震 20% 所受伤害");
            me.clear_downside(true);
            addQue(me, 2);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "驱散自身全部负面状态；10秒内免疫负面状态、防御+24%、招架+18%、减伤+18%，并反震 20% 所受伤害；同时凝 2 层【阙势】。战斗内外皆可用。"; }
    }
};