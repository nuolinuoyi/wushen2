/* 玉鼎循星器（金·器诀·循星）—— 鼎是盛东西的，星是走路的；把星子放进鼎里走一圈，倒出来的就不是星了。 */
this.inherits(SKILL);
this.id = "yuding_xunxing_qi";
this.name = "玉鼎循星器";
this.grade = 3;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "观星台旧人炼器时留下的残方。寻常器诀讲的是「打出去」，这一部讲的是「转回来」：出手的器物都循着一条周而复始的圆轨飞行，去时削人，回时也在削人；每一次往返都会在器物上多烙一点「星火」，星火攒够了，一器引动全轨，满天都是回旋的寒光。";
this.xuanzhu_desc = "来历：渡口铁匠铺的旧风箱上刻着一只缺了耳的鼎，鼎腹里绕着三圈星点，像是哪个学徒照着古图临的。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 3.2), mz: Math.round(lv * 1.5), bj_per: Math.floor(lv / 90), ds: Math.round(lv * 0.7), gjsd_per: Math.floor(lv / 110) } };
};
const C = WORLD.COMBAT;
const XING = "星火：每层使「回锋」「循星」威力提升，上限5层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && me.random(100) < 35) {
        C.selfStack(me, "xinghuo", "星火", 5, { prop: { mz_per: 2 }, duration: 14000, desc: XING });
    }
};
this.pfm = {
    fenxing: {
        name: "分星",
        distime: 6000, mp: 35, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N两指一弹，一枚星形暗器破空而出，飞至半途忽然一分为三，封死了$n左右去路——「分星」。</hiy>", target);
            C.hits(me, target, 2, function (i) { return { gj: me.gj * (0.36 + i * 0.05 + lv / 8000), attack_msg: "" }; });
            C.selfStack(me, "xinghuo", "星火", 5, { prop: { mz_per: 2 }, duration: 14000, desc: XING });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "两段分星连击，并凝 1 层【星火】（命中+2%/层，上限5层）。"; }
    },
    huifeng: {
        name: "回锋",
        distime: 12000, mp: 60, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "xinghuo");
            me.send_room("<hiy>$N方才出手的器物在半空划了一道弧，竟循着原路自己飞了回来，从$n背后又削了一记——「回锋」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (0.8 + n * 0.16 + lv / 5600), attack_msg: "" });
            if (target.hp > 0 && n >= 3) {
                WORLD.XZ.debuff(target, "xz_huifeng", "回锋破甲", 8000, { fy_per: -12, zj_per: -10 }, "回锋破甲：被来回削了两回，甲缝渐松，防御与招架俱降");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一器双削：每层【星火】+16% 威力；星火≥3层时令目标【回锋破甲】（防御-12%、招架-10%，8秒）。"; }
    },
    xunxing: {
        name: "循星",
        distime: 28000, mp: 110, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "xinghuo");
            if (n < 2) { me.notify("星火未聚，循不成这一圈星轨。"); return false; }
            C.take(me, "xinghuo");
            me.send_room("<hio>$N两手一撒，$n四周同时亮起" + n + "点寒芒，绕着$n飞成一圈首尾相接的星轨，收紧、收紧，最后齐齐钉了进去——「循星」！</hio>", target);
            for (let i = 0; i < n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.5 + n * 0.1 + lv / 5200), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【星火】≥2层：耗尽全部星火（上限5层），每层化作一段追命连击（每段 +10% 威力）。"; }
    }
};
