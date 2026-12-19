/* 穿霄裂云手（金·拳掌·裂云）—— 云看着软，可它压得住整座山；手能穿云而过，才算真的硬。 */
this.inherits(SKILL);
this.id = "chuanxiao_lieyun_shou";
this.name = "穿霄裂云手";
this.grade = 3;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "渡虚渡口挑夫里传出来的一门外家掌法。挑夫每日扛着担子上下栈桥，肩头被扁担磨出一层硬茧，日子久了，一拳能穿过两层麻袋打到里头的人。这路掌法只有三招：一记直刺「穿霄」点破护体，一记斜劈「裂云」撕开架势，最后一记收拳再出「垂天」，打的是对手刚缓过来的那口气。";
this.xuanzhu_desc = "来历：渡口的栈桥板缝里还卡着半截扁担，扁担头上被人用指甲刻了四个字：手比担硬。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 3.1), mz: Math.round(lv * 1.6), bj_per: Math.floor(lv / 90), str: Math.round(lv * 0.35), zj: Math.round(lv * 0.8) } };
};
const C = WORLD.COMBAT;
const YUN = "云隙：每层使「垂天」威力提升且无视部分招架，上限3层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && me.random(100) < 34) {
        WORLD.XZ.mark(target, "yunxi", "云隙", 3, YUN);
    }
};
this.pfm = {
    chuanxiao: {
        name: "穿霄",
        distime: 6000, mp: 35, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N五指并拢，直直朝$n胸口刺去，指风透衣而过，像一枝箭穿破了头顶那层云——「穿霄」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (0.9 + lv / 5800), attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.mark(target, "yunxi", "云隙", 3, YUN);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "直刺一击，并在目标护体上撕开 1 道【云隙】（上限3层，每层令其招架下降、受「垂天」伤害加深）。"; }
    },
    lieyun: {
        name: "裂云",
        distime: 12000, mp: 65, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "yunxi");
            me.send_room("<hiy>$N化掌为刀，斜斜从$n肩头劈下，掌风过处衣帛无声裂开一条长口——「裂云」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + n * 0.18 + lv / 5200), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_lieyun", "裂云", 8000, { zj_per: -15, fy_per: -10 }, "裂云：肩甲被斜劈出一道裂口，招架-15%、防御-10%");
                WORLD.XZ.mark(target, "yunxi", "云隙", 3, YUN);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "斜劈一击：每层【云隙】+18% 威力；令目标【裂云】（招架-15%、防御-10%，8秒）并再撕开 1 道云隙。"; }
    },
    chuitian: {
        name: "垂天",
        distime: 24000, mp: 95, release_time: 450,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "yunxi");
            if (n < 2) { me.notify("云隙未开，垂天之势压不下来。"); return false; }
            C.take(target, "yunxi");
            me.send_room("<hio>$N收拳于肋，吸气，出拳。那一拳明明往上走，落下来时却像整片垂在天边的云一齐压到了$n头顶——「垂天」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + n * 0.32 + lv / 4600), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && n >= 3) {
                target.add_status({ id: "xz_chuitian", name: "垂天压顶", duration: 1800, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一拳压得肩头一塌，膝弯了下去，半晌直不起腰。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【云隙】≥2层：耗尽全部云隙（上限3层），每层 +32% 威力并无视招架；3层时压住目标 1.8 秒。"; }
    }
};
