/* 太一归墟印（红·拳掌·归墟）—— 太一碎时，碎掉的那部分并没有消失，只是去了一个叫「归墟」的地方；这一掌，就是把那扇门重新按开。 */
this.inherits(SKILL);
this.id = "taiyi_guixu_yin";
this.name = "太一归墟印";
this.grade = 6;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.learn_condition = { skill: { unarmed: 2200 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_3000")) {
        me.notify("<hir>你按住印谱的手掌忽然一空——那页纸明明在眼前，掌心却什么也没摸到，只有一行字仿佛从很深的地方浮上来：「三千问心未破，归墟不纳无名之人。」</hir>");
        return false;
    }
    return true;
};
this.desc = "渡虚台旧壁上拓下来的一部残印，没有作者，没有落款，只有七枚指印深深陷在石里。此印打的不是人，是「印」字：每一印落在对手身上都会留下一枚「墟印」，墟印不会痛，也不会流血，只是悄悄地开着口子；等到口子够多，一印按下去，那些开口便会齐齐向内一收，把对手整个人往「归墟」里拖。此印越往深处走，掌法越是松、越是轻，像一扇自己缓缓推开、又自己合上的门。";
this.xuanzhu_desc = "来历：渡虚台的石壁上原有一行小字，被人拓走之后只剩最后半句：「……印者，印空也。」";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 5.2), mz: Math.round(lv * 2.3), fy_per: Math.floor(lv / 58), bj_per: Math.floor(lv / 60), ds_per: Math.floor(lv / 95) } };
};
const C = WORLD.COMBAT;
const YIN = "墟印：每层使「印落」「镇压」「太虚」对其伤害+5%，上限5层；满5层时被【太虚】自动引爆";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    let lv = me.query_skill(this.id, 0);
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 36) {
        WORLD.XZ.mark(target, "xuyin", "墟印", 5, YIN);
    }
    if (me.query_temp("xz_taixu") && C.count(target, "xuyin") >= 5) {
        let n = C.take(target, "xuyin");
        target.send_room("<hir>$N周身五枚墟印同时向内一缩，像被一只看不见的手攥住了——「太虚」自行发动了！</hir>", me);
        C.hit(me, target, { gj: me.gj * (0.9 + n * 0.3 + lv / 5000), attack_msg: "" });
        if (target.hp <= 0) C.killCheck(me, target);
    }
    if (me.query_temp("xz_guixu") && sh > 0) {
        me.do_recover(Math.round(me.max_hp * 0.03));
    }
};
this.pfm = {
    yinluo: {
        name: "印落",
        distime: 6000, mp: 40, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N手掌软软地垂下去，又软软地按到$n身前，像在纸上轻轻落了一方印——「印落」。</hiz>", target);
            let n = C.count(target, "xuyin");
            C.hits(me, target, 2, function (i) { return { gj: me.gj * (0.42 + n * 0.05 + lv / 7500), attack_msg: "" }; });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "xuyin", "墟印", 5, YIN);
                WORLD.XZ.mark(target, "xuyin", "墟印", 5, YIN);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "双掌轻按：两段伤害，每段随目标【墟印】层数增伤 5%；随后在目标身上叠 2 层【墟印】（上限 5 层）。"; }
    },
    zhenji: {
        name: "镇压",
        distime: 14000, mp: 100, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xuyin");
            if (n < 1) { me.notify("对方身上空无一印，无从镇压。"); return false; }
            C.take(target, "xuyin");
            me.send_room("<hiz>$N五指张开，掌心那枚淡淡的印痕倏然亮起，$n身上" + n + "枚墟印一齐应声——「镇压」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + n * 0.35 + lv / 4300), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && n >= 3) {
                target.add_status({ id: "xz_jiji_seal", name: "墟封", duration: 2500, is_busy: true, no_diff: true, override: 2, start_msg: "$n张嘴欲喊，声音却像被什么东西吞了进去，招式的起手僵在半空。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标有【墟印】：耗尽全部墟印（上限5层），每层 +35% 威力并无视招架；墟印≥3层时封住目标 2.5 秒。"; }
    },
    guixu: {
        name: "归墟",
        distime: 28000, mp: 120, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N双掌交叠，掌心向内合拢，十指之间仿佛多出一口极小的、深不见底的井——「归墟」。</hiz>");
            me.set_temp("xz_guixu", 1, 14000);
            WORLD.XZ.buff(me, "xz_guixu_st", "归墟", 14000, { gj_per: 18, mz_per: 18, zj_per: 20, ds_per: 10 }, "归墟：攻击+18%、命中+18%、招架+20%、闪避+10%；每次命中回复 3% 气血");
        },
        query_desc: function (me, lv) { return "14秒内开一口【归墟】：攻击+18%、命中+18%、招架+20%、闪避+10%，每次出手命中回复 3% 气血。战斗内外皆可用。"; }
    },
    taixu: {
        name: "太虚无量",
        distime: 42000, mp: 300, release_time: 900,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N一掌推出，掌前虚空像被按塌了一块，所有光、所有声音都朝那一点塌进去——「太虚无量」！</hir>", target);
            me.set_temp("xz_taixu", 1, 16000);
            WORLD.XZ.buff(me, "xz_taixu_st", "太虚", 16000, { gj_per: 30, bj_per: 22, gjsd_per: 18 }, "太虚：攻击+30%、暴击+22%、普攻速度+18%；目标墟印满5层时自动引爆并重创之");
            let n = C.count(target, "xuyin");
            C.take(target, "xuyin");
            for (let e of WORLD.XZ.enemies(me, 2)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (1.15 + n * 0.26 + lv / 3800), no_dodge: true, attack_msg: "" });
                if (e.hp > 0) {
                    WORLD.XZ.mark(e, "xuyin", "墟印", 5, YIN);
                    WORLD.XZ.mark(e, "xuyin", "墟印", 5, YIN);
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "16秒【太虚】：攻击+30%、暴击+22%、普攻速度+18%；立刻对至多 2 名敌人重击（按目标墟印数增伤并无视闪避）并各叠 2 层墟印；【太虚】期间目标墟印满 5 层会自动引爆追加一段重击。"; }
    }
};
