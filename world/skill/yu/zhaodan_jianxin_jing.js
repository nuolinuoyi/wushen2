/* 照胆鉴心经（金·格御·照胆）—— 照胆台上悬着一面古镜，据说镜子照的不是脸，是胆；胆气虚的人站到镜前，镜里便是一片空。 */
this.inherits(SKILL);
this.id = "zhaodan_jianxin_jing";
this.name = "照胆鉴心经";
this.grade = 3;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.desc = "照胆台的石门后头有一条长廊，廊里没有灯，只有一面面嵌在墙里的旧铜镜。守台人说，这些镜子早先照的是登台人的「胆」——心虚的照不出影，胆壮的，镜里的自己比外头站着的高出一头。守台人一脉传下的《鉴心经》不教人出手伤人，只教人「照」：每一次格开对手的兵刃，便把对手那一刀的锐气在镜面上照一照，照下来凝成一层「鉴」；鉴在身内，人便像身后立了一面镜子，敌人的招式递到镜前都得先慢半拍。鉴积到两层，便能借着镜光反照回去——「照影」照见对手招里的怯处，让它自己先慌三分；「洗心」把缠身的浊气往镜面上一抹，抹去便是干净；「鉴胆」则是把攒下的镜光尽数推出，一面古镜轰然立到敌手身前，镜中人影重重，胆虚者自溃。";
this.xuanzhu_desc = "来历：照胆台洗心池底沉着半面碎镜，镜面被水冲得发白，凑近了看，映出来的影子总比人慢上半息。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 1.75), fy: Math.round(lv * 1.6), max_hp: Math.round(lv * 26), diff_sh_per: Math.floor(lv / 80), diff_downside_per: Math.floor(lv / 95) } };
};
const C = WORLD.COMBAT;
const JIAN = "鉴：镜面上照下的一点锐气，每层防御+4%、攻击+2%、减伤+2%，上限3层；「鉴胆」可将其尽数推出";
function addJian(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "zd_jian", "鉴", 3, { prop: { fy_per: 4, gj_per: 2, diff_sh_per: 2 }, duration: 14000, desc: JIAN });
    }
}
this.on_parry_over = function (me, attacker, par) {
    if (!par || !par.is_parry || !this.is_enable(me)) return;
    if (me.random(100) < 50) addJian(me, 1);
};
this.pfm = {
    zhaoying: {
        name: "照影",
        distime: 8000, mp: 55, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N翻掌如镜，镜面朝$n一照，镜里映出的那个$n肩头往内缩了半寸——$N照见那一处怯，抬手便朝那里印了过去——「照影」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5000), attack_msg: "" });
            addJian(me, 1);
            WORLD.XZ.debuff(target, "xz_zhaoying_debuff", "影怯", 6000, { mz_per: -12, fy_per: -10 }, "影怯：被镜子照出了怯处，命中-12%、防御-10%");
            me.set_temp("reflect", { pct: 0.16 }, 6000);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "翻掌照影：造成约 100% 基础伤害并凝 1 层【鉴】；目标 6 秒内命中-12%、防御-10%；自身 6 秒内反伤 16% 所受伤害（一次）。"; }
    },
    xixin: {
        name: "洗心",
        distime: 20000, mp: 85, release_time: 420,
        use: function (me, target, lv) {
            me.send_room("<hic>$N垂目如临镜，抬手在虚空中一抹，像把镜面上的尘灰抹去；缠在身上的寒热痛痒随这一抹尽数退去，镜面重又清亮——「洗心」。</hic>");
            me.clear_downside(true);
            C.heal(me, Math.round(me.max_hp * 0.1 + lv * 10));
            addJian(me, 1);
            WORLD.XZ.buff(me, "xz_xixin_st", "心镜", 8000, { diff_downside_per: 50 }, "心镜：镜面既清，负面抗拒大增");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "驱散自身全部负面状态，回复约 10% 气血，凝 1 层【鉴】；8秒内负面抵抗+50%。"; }
    },
    jiandan: {
        name: "鉴胆",
        distime: 26000, mp: 150, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "zd_jian");
            if (n < 2) { me.notify("镜光未足两层，这面镜子立不起来。"); return false; }
            C.take(me, "zd_jian");
            me.send_room("<hic>$N把攒下的" + n + "层镜光一齐推向$n身前，半空中仿佛立起一面一人高的古镜；镜里照出$n自己的脸，也照出他眼底那一点没藏住的虚，镜光一压，那点虚便从里头裂了开来——「鉴胆」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + n * 0.3 + lv / 4200), no_parry: true, attack_msg: "" });
            WORLD.XZ.buff(me, "xz_jiandan_st", "胆气", 10000, { fy_per: 20, gj_per: 16, diff_sh_per: 10 }, "胆气：鉴心已明，防御+20%、攻击+16%、减伤+10%");
            me.set_temp("reflect", { pct: 0.14 }, 8000);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【鉴】≥2层：耗尽鉴，一镜推出（约 130% + 每层 30%，无视招架）；10秒内防御+20%、攻击+16%、减伤+10%，8秒内反伤 14% 所受伤害（一次）。"; }
    }
};