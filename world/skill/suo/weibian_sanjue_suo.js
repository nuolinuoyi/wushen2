/* 韦编三绝索（金·索法·编）—— 竹简要用熟牛皮绳编起来才成书；绳断了再编，编了又断，三回之后，那卷书才算真正翻过。 */
this.inherits(SKILL);
this.id = "weibian_sanjue_suo";
this.name = "韦编三绝索";
this.grade = 3;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.desc = "汗青简廊里有一卷无字的书，用最旧的熟牛皮绳编着，绳是断了又接、接了又断的，接头处磨得发亮，一共三处。守简的老书吏说，这卷书被人翻过太多回，编绳断了三回，每断一回，书里的字便少一行，如今只剩一卷白简。他把「编」字化进一根长索：索每扫中一回，便算替对手身上编进一道「编」；编到第二道、第三道，绳与绳之间便绞紧了，对手越是挣动，越觉得自己被一圈看不见的旧绳捆住。编够了，一记「绝编」把三道绳同时收紧，绳不打人，勒人的是那三道绳绞紧时带起的一股拧劲；而「复编」是把断掉的绳重新接上——接上的那一瞬，人也会像被重新编起来的书一样，把散掉的精气一口气收拢回来。";
this.xuanzhu_desc = "来历：汗青心那卷无字简的编绳有三个接头，每一个接头处都缠着一小截更细的丝，丝上打着一个极小的结，像是编绳的人怕它再断。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 3.3), mz: Math.round(lv * 1.8), bj_per: Math.floor(lv / 78), ds: Math.round(lv * 0.6), fy: Math.round(lv * 0.8) } };
};
const C = WORLD.COMBAT;
const BIAN = "编：每层命中+3%、攻击+2%，上限3层；「绝编」「复编」可将其尽数抽出";
function addBian(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "weibian", "编", 3, { prop: { mz_per: 3, gj_per: 2 }, duration: 14000, desc: BIAN });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 42) addBian(me, 1);
};
this.pfm = {
    bianjian: {
        name: "编简",
        distime: 8000, mp: 65, release_time: 280,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N长索一抖，索梢在半空挽了个活结，斜斜扫上$n腰侧，结头一收，像一根熟牛皮绳从竹简边上穿过去，把两片简紧紧编在了一处——「编简」。</hiy>", target);
            for (let i = 0; i < 2; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.5 + lv / 7200), attack_msg: "" });
            }
            addBian(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "穿绳编简：连扫 2 索（每索约 50% 基础），并使自身凝 1 层【编】。"; }
    },
    juebian: {
        name: "绝编",
        distime: 15000, mp: 100, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "weibian");
            if (n < 2) { me.notify("绳未编紧，这一抽抽不动。"); return false; }
            C.take(me, "weibian");
            me.send_room("<hiy>$N把长索往回一抽，索身在$n胸前连绞三绞，把先前编进去的" + n + "道绳一齐绞紧，绞得$n身子一僵，仿佛一卷被绳子勒得变了形的旧书——「绝编」！</hiy>", target);
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.68 + n * 0.26 + lv / 5200), no_dodge: i === 2, cirt: (i === 2 && n >= 3) ? function () { return true; } : null, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【编】≥2层：耗尽编，连抽 3 索（每索 68% + 每层 26% 威力），末索无视闪避；层数满 3 时末索必中暴击。"; }
    },
    fubian: {
        name: "复编",
        distime: 26000, mp: 130, release_time: 450,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "weibian");
            if (n < 1) { me.notify("绳还在手上，没什么可接的。"); return false; }
            C.take(me, "weibian");
            me.send_room("<hiy>$N长索猛地兜回怀里，一挽一绕，把断开的索头重新打了个结，结紧的那一瞬，身上散掉的精气像被重新编起来的书一样，一页一页收回原处；$N借着这一收之势，把索梢又甩了出去，直抽$n面门——「复编」！</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.2 + n * 0.32 + lv / 4000), no_parry: true, attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * 0.03 * n));
            WORLD.XZ.buff(me, "xz_fubian_st", "韦编", 5000, { fy_per: 18, diff_downside_per: 60 }, "韦编：旧绳复紧，防御+18%、受负面状态时间大减");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【编】≥1层：耗尽编，接绳反抽（每层 +32% 威力且无视招架），回复 3%×层数 气血；5秒内防御+18%、减负面 60%。"; }
    }
};