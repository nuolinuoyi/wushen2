/* 裁云听雨剑（金·剑诀·剑鸣）—— 剑被人格开不可怕，怕的是格开之后就忘了那一剑本来要去哪里。 */
this.inherits(SKILL);
this.id = "caiyun_tingyu_jian";
this.name = "裁云听雨剑";
this.grade = 3;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "扶桑日下常有一场不长不短的太阳雨，雨丝斜斜地穿过日头，薄得像一层被裁开的云。海边的剑客在雨里练剑，练的不是如何一剑中的，而是如何听：剑被闪开、被格开，那一声金铁相错的「剑鸣」便记在了心里——鸣一次，剑便更认得对手的破绽一分。等到剑鸣积满三声，一剑「裁云」递出去，不再走眼睛看的那条路，只走耳朵听见的那条路；而一记「织雨」，只是让对手淋在雨里，把破绽一层层打湿。";
this.xuanzhu_desc = "来历：扶桑晞发顶的山石上有一道极细的剑痕，横着把一块青苔裁成两半，切口上竟还挂着未干的水珠。";
this.query_enable_prop = function (lv) {
    return { sword: { gj: Math.round(lv * 3.3), mz: Math.round(lv * 1.6), bj_per: Math.floor(lv / 95), dex: Math.round(lv * 0.3), add_bjsh_per: Math.floor(lv / 130) } };
};
const C = WORLD.COMBAT;
const MING = "剑鸣：每层暴击+3%、命中+2%，上限3层；被闪避或格开时最容易听见；「裁云」可尽数兑现";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target) return;
    if (par && (par.is_dodge || par.is_parry)) {
        C.selfStack(me, "jianming", "剑鸣", 3, { prop: { bj_per: 3, mz_per: 2 }, duration: 14000, desc: MING });
    }
};
this.pfm = {
    tingyu: {
        name: "听雨",
        distime: 12000, mp: 55, release_time: 300, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N收了剑势，侧耳向着檐外的雨声，眼睛半阖；雨丝落在剑脊上，一滴滴都像在替对手说话——「听雨」。</hiy>");
            WORLD.XZ.buff(me, "xz_tingyu_st", "听雨", 8000, { mz_per: 20, bj_per: 15, ds_per: 10 }, "听雨：命中+20%、暴击+15%、闪避+10%");
            C.selfStack(me, "jianming", "剑鸣", 3, { prop: { bj_per: 3, mz_per: 2 }, duration: 14000, desc: MING });
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "8秒内命中+20%、暴击+15%、闪避+10%，并凝 1 层【剑鸣】。战斗内外皆可用。"; }
    },
    caiyun: {
        name: "裁云",
        distime: 15000, mp: 80, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "jianming");
            if (n < 1) { me.notify("剑鸣未起，耳边的路还没听清楚。"); return false; }
            C.take(me, "jianming");
            me.send_room("<hiy>$N不再看$n，只顺着耳中那" + n + "声残存之鸣递出一剑；剑光薄如裁纸，贴着$n的护势边缘一滑而过，把眼前那片雨云齐齐裁开——「裁云」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + n * 0.28 + lv / 4300), no_dodge: true, no_parry: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【剑鸣】≥1层：耗尽剑鸣，每层 +28% 威力，此剑依耳不依眼，无视闪避与招架。"; }
    },
    zhiyu: {
        name: "织雨",
        distime: 22000, mp: 95, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N剑尖连点，剑光细碎得像一场斜织的太阳雨，一蓬一蓬罩向$n——「织雨」！雨丝落在护势上，滴滴答答，把每一处破绽都打得又湿又重。</hiy>", target);
            for (let i = 0; i < 4; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.5 + lv / 6800), attack_msg: "" });
            }
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_zhiyu", "雨湿", 6000, { ds_per: -15, mz_per: -8 }, "雨湿：衣袂沾雨，身法迟滞，躲闪-15%、命中-8%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "四剑连织，每剑约半倍威力；命中后令目标【雨湿】：躲闪-15%、命中-8%，持续6秒。"; }
    }
};