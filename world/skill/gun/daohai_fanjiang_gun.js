/* 倒海翻江棍（紫·棍法·连浪）—— 一棍是一朵浪，十棍便是一片海；海不是被一棍打倒的，是被一浪接一浪压垮的。 */
this.inherits(SKILL);
this.id = "daohai_fanjiang_gun";
this.name = "倒海翻江棍";
this.grade = 4;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.desc = "弱水边上有个守渡口的老卒，年轻时在墟海看过真正的无潮之海：没有风，水却一层一层自己涌。他拿一根浸了水的木棍在渡口石上敲了三十年，敲出一路不讲道理的棍法——棍不必重，重要的是别停：每一棍落在实处，便多压住一重「连浪」，浪叠到四重，棍杆自己都在手里发颤。「搅海」是先把水搅浑、把浪头抢出来；「翻江」是就着这些浪头一重接一重往上顶；「倒海」则是捧起全部浪头，兜头砸下去，砸得连对手脚下的地都像要翻了。";
this.xuanzhu_desc = "来历：弱水津的旧渡石上密密麻麻全是棍坑，浅的刚过一寸，深的有半尺，像是同一根棍子从年轻敲到了老。";
this.query_enable_prop = function (lv) {
    return { club: { gj: Math.round(lv * 4.2), fy: Math.round(lv * 2.4), zj: Math.round(lv * 1.6), fy_per: Math.floor(lv / 68), diff_sh_per: Math.floor(lv / 90) } };
};
const C = WORLD.COMBAT;
const LIANLANG = "连浪：每层攻击+3%、普攻速度+2%，上限4层；须持续命中续浪，逾时即散；「翻江」「倒海」可将其尽数砸出";
function addLang(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "lianlang", "连浪", 4, { prop: { gj_per: 3, gjsd_per: 2 }, duration: 6000, desc: LIANLANG });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry) addLang(me, 1);
};
this.pfm = {
    jiaohai: {
        name: "搅海",
        distime: 9000, mp: 70, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N把棍往身后一插，双手扶棍一拧，棍风便像一支搅杆似的在$n身前搅开三圈，水花似的劲气四下飞溅——「搅海」！</hiz>", target);
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.46 + lv / 7200), attack_msg: "" });
            }
            addLang(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "三棍搅浪：连打 3 棍（每棍约半倍基础），并使自身额外凝 1 层【连浪】。"; }
    },
    fanjiang: {
        name: "翻江",
        distime: 16000, mp: 105, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "lianlang");
            if (n < 2) { me.notify("连浪未起，翻不动这条江。"); return false; }
            C.take(me, "lianlang");
            me.send_room("<hiz>$N双手握棍自下向上一挑，那" + n + "重连浪顺着棍势一重顶着一重往上翻涌，一棍比一棍高，一棍比一棍急——「翻江」！</hiz>", target);
            let cnt = 2 + n;
            for (let i = 0; i < cnt; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.52 + n * 0.09 + lv / 6600), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【连浪】≥2层：耗尽连浪，连翻 2+层数 棍（每棍 +52% 基础 + 每层9%），最后一棍落在最高处。"; }
    },
    daohai: {
        name: "倒海",
        distime: 28000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "lianlang");
            if (n < 1) { me.notify("无浪可倒，这一棍只能砸在自己脚边。"); return false; }
            C.take(me, "lianlang");
            me.send_room("<hiz>$N把攒下的" + n + "重连浪尽数兜在棍头，双脚一蹬，整个人连棍带浪一齐压下来，仿佛头顶那片海被人倒提着倾泻而下——「倒海」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.28 + n * 0.3 + lv / 4300), no_dodge: true, attack_msg: "" });
            if (target.hp > 0 && n >= 4) {
                target.add_status({ id: "xz_daohai_busy", name: "浪压", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一棍连人带势压进地里半寸，半晌喘不上气。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【连浪】≥1层：耗尽连浪，每层 +30% 威力且无视闪避；层数满4时浪压目标 2 秒。"; }
    }
};