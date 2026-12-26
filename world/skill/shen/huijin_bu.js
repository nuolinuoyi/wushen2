/* 灰烬步（金·身法·灰行）—— 星烬原的火烧过之后，地面上连脚印都没留下；有人却在那上面走出一条路来，脚抬起，灰还是平的。 */
this.inherits(SKILL);
this.id = "huijin_bu";
this.name = "灰烬步";
this.grade = 3;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "星烬原的黑灰有半尺厚，行路的人一脚踩下去，灰能没过脚踝，拔出脚来要费不小的力气。可原上偶尔能看见一种奇怪的痕迹：灰面上平平整整，只有一线极浅的印子，像有什么东西贴着灰面滑过去，既不陷进去，也不留下完整的脚印。拾荒的人说，那是早年一个逃荒的妇人留下的——她背着一口装星烬的陶罐赶路，罐里的烬不能撒，脚下的灰不能陷，她便把整副身子的分量都搁在脚掌那一线薄薄的灰壳上，走一步，灰壳裂一声，人已到了下一步。这路步法练的便是一个「轻」字：灰行时脚不陷灰，身法一轻，闪避自然高；灰积三层，再「扬灰」——脚下一扫，把积在鞋底的灰尽数扬起来，迷了对手的眼，也让自己的身子像一片被风掀起的灰絮，借势挪开。";
this.xuanzhu_desc = "来历：星烬原尽头一段灰路，路面上留着两行极浅的脚印，每行只到半途便断了；脚印旁插着一只豁了口的旧陶罐，罐里半点星烬也没有，罐底只沾着一层鞋底的灰。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 2.8), zj: Math.round(lv * 1.6), ds_per: Math.floor(lv / 95), gjsd_per: Math.floor(lv / 120), dex: Math.round(lv * 0.35) } };
};
const C = WORLD.COMBAT;
const HUI = "灰：踏灰行路积下的一层轻劲，每层闪避+4%、普攻速度+3%、命中+2%，上限3层；「扬灰」「烬身」可将其尽数散出";
function addHui(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "hj_hui", "灰", 3, { prop: { ds_per: 4, gjsd_per: 3, mz_per: 2 }, duration: 14000, desc: HUI });
    }
}
this.on_dodge_over = function (me, attacker, par) {
    if (!par || !par.is_dodge || !this.is_enable(me)) return;
    if (me.random(100) < 55) addHui(me, 1);
};
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 38) addHui(me, 1);
};
this.pfm = {
    tahui: {
        name: "踏灰",
        distime: 8000, mp: 52, release_time: 280,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N脚尖在灰地上一旋，脚掌贴着灰壳滑出半步，人已绕到$n侧后，顺势一掌印在$n肩胛——「踏灰」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 4600), attack_msg: "" });
            addHui(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "滑步印掌：造成约 105% 基础伤害并凝 1 层【灰】。"; }
    },
    yanghui: {
        name: "扬灰",
        distime: 16000, mp: 95, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "hj_hui");
            if (n < 1) { me.notify("脚底还没积下灰，这一脚扬不起来。"); return false; }
            C.take(me, "hj_hui");
            me.send_room("<hic>$N脚跟在灰地上一扫，积在鞋底的" + n + "层黑灰尽数扬起，灰雾兜头罩向$n；雾里头$N身形一晃，已贴着灰面滑到近前，一掌拍在$n胸口——「扬灰」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.2 + n * 0.24 + lv / 4400), no_dodge: n >= 2, attack_msg: "" });
            WORLD.XZ.buff(me, "xz_yanghui_st", "扬灰", 8000, { ds_per: 22, gjsd_per: 16 }, "扬灰：灰雾在身，闪避+22%、普攻速度+16%");
            if (target.hp > 0 && n >= 2) {
                WORLD.XZ.debuff(target, "xz_yanghui_debuff", "迷灰", 6000, { mz_per: -16, ds_per: -10 }, "迷灰：灰雾迷眼，命中-16%、闪避-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【灰】≥1层：耗尽灰，扬灰滑步（约 120% + 每层 24%；≥2层无视闪避并令目标 6 秒内命中-16%、闪避-10%）；8秒内闪避+22%、普攻速度+16%。"; }
    },
    jinshen: {
        name: "烬身",
        distime: 25000, mp: 120, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "hj_hui");
            if (n < 2) { me.notify("灰未积足两层，身法散不成烬。"); return false; }
            C.take(me, "hj_hui");
            me.send_room("<hic>$N把攒下的" + n + "层灰劲尽数散在周身，整个人像一撮被风托起来的灰烬，忽左忽右，$n连出数击都落了空；散灰之中，$N指尖却已三次点在$n身上——「烬身」！</hic>", target);
            let hits = 2 + n;
            for (let i = 0; i < hits; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.55 + n * 0.1 + lv / 6800), attack_msg: "" });
            }
            WORLD.XZ.buff(me, "xz_jinshen_st", "烬身", 8000, { ds_per: 24, zj_per: 20, gjsd_per: 16 }, "烬身：身如散烬，闪避+24%、招架+20%、普攻速度+16%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【灰】≥2层：耗尽灰，散身连击 2+层数 下（每下 55% + 每层 10%）；8秒内闪避+24%、招架+20%、普攻速度+16%。"; }
    }
};