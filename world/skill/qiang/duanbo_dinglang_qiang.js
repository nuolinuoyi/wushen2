/* 断波定浪枪（蓝·枪法·浪势）—— 水断不了，可浪头能定；枪一停，浪就散，枪不停，浪就一层压一层。 */
this.inherits(SKILL);
this.id = "duanbo_dinglang_qiang";
this.name = "断波定浪枪";
this.grade = 2;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.desc = "墟海无潮，却有一种看不见的浪，一涌一涌地推人。守在老栈桥头的枪客看久了，悟出一路枪法：枪不追人，只追浪头——每一枪落在实处，枪尖便多压住一重「浪」，浪压得越沉，第五枪起便越难收；若是哪一枪落了空、或是隔得久了，浪头就散了，得从头再来。所以使这路枪的人最忌犹豫，枪尖一旦递出去，便是一重接一重，直压到对手抬不起头来，再用一记「断波」把攒下的浪头整个拍下去。";
this.xuanzhu_desc = "来历：墟海碎槎廊的旧栈桥上，有人用枪尖在木板上刻下四道由浅入深的划痕，第五道没有刻完——木板在那里断了。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 2.55), mz: Math.round(lv * 1.35), bj_per: Math.floor(lv / 115), ds: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const LANG = "浪：每层攻击+2%、命中+2%，上限4层；须持续命中续浪，逾时即散；「断波」可尽数拍出";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry) {
        C.selfStack(me, "lang", "浪", 4, { prop: { gj_per: 2, mz_per: 2 }, duration: 5000, desc: LANG });
    }
};
this.pfm = {
    dinglang: {
        name: "定浪",
        distime: 7000, mp: 30, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N枪尖一沉，贴着水面似的横横一带，这一带不求伤人，只求把眼前那重浪头稳稳压住——「定浪」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5200), attack_msg: "" });
            C.selfStack(me, "lang", "浪", 4, { prop: { gj_per: 2, mz_per: 2 }, duration: 5000, desc: LANG });
            C.selfStack(me, "lang", "浪", 4, { prop: { gj_per: 2, mz_per: 2 }, duration: 5000, desc: LANG });
            WORLD.XZ.buff(me, "xz_dinglang_st", "定浪", 6000, { mz_per: 15 }, "定浪：枪势既定，命中+15%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "定住浪头：造成伤害并连凝 2 层【浪】；6秒内命中+15%。"; }
    },
    duanbo: {
        name: "断波",
        distime: 14000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "lang");
            if (n < 2) { me.notify("浪头未成，这一枪断不开。"); return false; }
            C.take(me, "lang");
            me.send_room("<hic>$N枪势不停反进，攒下的" + n + "重浪头被枪杆一绞，齐齐叠在枪尖上，朝着$n当头拍落——「断波」！</hic>", target);
            for (let i = 0; i < n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.72 + n * 0.14 + lv / 5800), no_parry: i === n - 1, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【浪】≥2层：耗尽浪层，连拍 层数 枪（每枪 +14% 威力），末枪无视招架。"; }
    }
};