/* 裂云穿霄枪（蓝·枪诀·裂云）—— 凡出枪必留「枪势」，枪势越积越沉，最后贯破云霄。 */
this.inherits(SKILL);
this.id = "lieyun_chuanxiao";
this.name = "裂云穿霄枪";
this.grade = 2;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.desc = "裂云枪法的进境。枪法中有了「势」：每出一枪，枪杆上便沉一分枪势。枪势满时，这一枪便不再刺人，而是刺天——「穿霄」之下，身法再快也躲不开。";
this.xuanzhu_desc = "来历：赤梧山枪掌教燕七年轻时一枪戳穿了试炼洞的石顶，阳光漏下来照在枪尖上，像开了窍。";
this.query_enable_prop = function (lv) {
    return { staff: { mz: Math.round(lv * 1.0), gj: Math.round(lv * 1.6), zj: Math.round(lv * 1.0) } };
};
const C = WORLD.COMBAT;
const GAIN = { prop: { gj_per: 2 }, name: "枪势", desc: "枪势：每层+2%攻击", max: 10 };
this.on_attack_over = function (me, target, par, sh) {
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && this.is_enable(me)) {
        WORLD.XZ.gain(me, "qiang_shi", "枪势", 10, "枪势：每层+2%攻击");
        me.query_status && me.status && C.count(me, "qiang_shi") === 1 && me.send_room("<hig>$N一枪递出，枪杆上隐隐凝起一层沉势。</hig>");
    }
};
this.pfm = {
    chuanxiao: {
        name: "穿霄",
        distime: 9000, mp: 45, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "qiang_shi");
            me.send_room("<hic>$N枪尖朝天一指，枪势自枪杆一路沉到足底，再自足底轰然贯上枪尖——「穿霄」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + n * 0.08 + lv / 5000), no_dodge: true, no_parry: true, attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.gain(me, "qiang_shi", "枪势", 10, "枪势：每层+2%攻击");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "无视躲闪与招架的穿霄一枪，每层【枪势】追加8%威力，命中后再生1层枪势。"; }
    },
    lishi: {
        name: "砺势",
        distime: 20000, mp: 40, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hig>$N枪交左手，右掌沿枪杆一抹，枪身嗡然震鸣，枪势沉凝如铁。</hig>");
            for (let i = 0; i < 3; i++) WORLD.XZ.gain(me, "qiang_shi", "枪势", 10, "枪势：每层+2%攻击");
            WORLD.XZ.buff(me, "xz_lishi", "砺势", 8000, { mz_per: 15, gj_per: 10 }, "砺势：枪势愈沉，攻命俱增");
        },
        query_desc: function (me, lv) { return "直接凝聚3层【枪势】，8秒内命中+15%、攻击+10%。战斗内外皆可用。"; }
    }
};
