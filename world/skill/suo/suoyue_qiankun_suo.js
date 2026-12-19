/* 锁月乾坤索（金·索法·乾坤）—— 一根索子扔出去，月亮锁不住，锁个人却够了；索子收回来，连乾坤都能兜进袖里。 */
this.inherits(SKILL);
this.id = "suoyue_qiankun_suo";
this.name = "锁月乾坤索";
this.grade = 3;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.desc = "玄都旧朝有一位司天监的老监正，一生立志要把月亮量个明白，临终前却只留下一句「锁不住」。他的徒弟不信，把师父量月的索子改成了兵器：索子沾了人手便留下「索痕」，痕越多，缠得越紧；「锁月」一索飞出，痕满之时，人便像被钉在了当场；「缠丝」不杀人，只把对手一圈圈缠进茧里；「乾坤一掷」则把满场的索痕一并收紧，任你有三头六臂，也只能眼睁睁看着索子勒进肉里。";
this.xuanzhu_desc = "来历：观星台倾倒的那根铜柱上，至今还缠着一截烂不掉的星纹索，索头系着一小块刻着「月」字的铜牌。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 3.0), mz: Math.round(lv * 1.5), zj_per: Math.floor(lv / 70), ds_per: Math.floor(lv / 100), dex: Math.round(lv * 0.35) } };
};
const C = WORLD.COMBAT;
const HEN = { desc: "索痕：每层使招架-4%、命中-3%，并提升「锁月」「乾坤一掷」的威力，上限5层", prop: { zj_per: -4, mz_per: -3 } };
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 40) {
        WORLD.XZ.mark(target, "suohen", "索痕", 5, HEN.desc, HEN.prop);
    }
};
this.pfm = {
    suoyue: {
        name: "锁月",
        distime: 12000, mp: 70, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "suohen");
            me.send_room("<hiy>$N腕一抖，索子化作一道乌亮的弧光绕过$n的肩颈，索头「叮」一声扣在$n身后的石柱上——「锁月」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (0.75 + n * 0.18 + lv / 5000), no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "suohen", "索痕", 5, HEN.desc, HEN.prop);
                WORLD.XZ.mark(target, "suohen", "索痕", 5, HEN.desc, HEN.prop);
                let m = C.count(target, "suohen");
                if (m >= 3) {
                    target.add_status({ id: "xz_suoyue", name: "锁月", duration: 2500, is_busy: true, no_diff: true, override: 2, start_msg: "$n周身索痕一齐收紧，被那根索子牢牢钉在了原地，动弹不得。" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一索锁身：无视闪避，每层【索痕】+18% 威力，命中后叠 2 层索痕；索痕达到 3 层时钉住目标 2.5 秒。"; }
    },
    chansi: {
        name: "缠丝",
        distime: 10000, mp: 50, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N指尖轻弹，索尾散成千万缕细丝，无声无息地缠上$n的手腕与脚踝，越挣越紧。</hiy>", target);
            C.dot(target, me, {
                id: "xz_chansi", name: "缠丝", dmg: Math.round(me.gj * (0.35 + lv / 7000)), count: 3, every: 4000,
                desc: "缠丝：细索勒入皮肉，每息绞杀一次", tick_msg: "<hiy>缠在$N身上的细索又紧了一分，勒出一道细细的血线。</hiy>"
            });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "suohen", "索痕", 5, HEN.desc, HEN.prop);
                WORLD.XZ.debuff(target, "xz_chansi_slow", "缠足", 6000, { gjsd_per: -20, ds_per: -10 }, "细索缠足：普攻速度-20%、躲闪-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "细索缠身：为目标种下 3 段持续绞杀伤害，叠 1 层【索痕】，并使其 6 秒内普攻速度-20%、躲闪-10%。"; }
    },
    qiankun: {
        name: "乾坤一掷",
        distime: 28000, mp: 130, release_time: 700,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N把整根索子往空中一抛，索身自成一圈，把方圆之内的影子统统圈了进去，而后猛地一收——「乾坤一掷」！</hiy>", target);
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                let n = C.take(e, "suohen");
                C.hit(me, e, { gj: me.gj * (0.9 + n * 0.3 + lv / 4500), no_parry: n >= 2, attack_msg: "" });
                if (e.hp > 0 && n >= 3) {
                    e.add_status({ id: "xz_qiankun", name: "乾坤束", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被收紧的索圈勒得眼前一黑，整个人像被装进了一只袋子里。" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "收紧全场索痕：攻击至多 3 名敌人，每层【索痕】+30% 威力，索痕≥2层时无视招架，≥3层时束住目标 2 秒。"; }
    }
};
