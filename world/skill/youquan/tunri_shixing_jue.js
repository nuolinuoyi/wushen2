/* 吞日噬星诀（紫·噬诀·吞日）—— 日头吞下去，星子嚼碎了；世上最饿的东西，从来不是肚子。 */
this.inherits(SKILL);
this.id = "tunri_shixing_jue";
this.name = "吞日噬星诀";
this.grade = 4;
this.can_enables = ["bite", "unarmed"];
this.lianxi_level = 1;
this.desc = "幽泉教的老一辈说，噬之一道走到深处会饿，不是肚子饿，是骨子里饿——饿到想把日头星子一并吞了。这路噬诀便把那点「饿」养成了一轮「日轮」：每咬实一口，腹中便亮一分；「吞日」一口咬下，把日轮化作滚烫的生机咽回肚里；「噬星」张口一吸，满场敌人身上的精气都往嘴里来；「蚀月」不咬肉，专啃对手的筋骨气力，啃到对方手软脚软，自己腹中的日轮却又亮了一圈。";
this.xuanzhu_desc = "来历：幽泉渊血莲池边有一块被咬缺一角的黑石，石面上留着两排牙印，深有一寸。";
this.query_enable_prop = function (lv) {
    return {
        bite: { gj: Math.round(lv * 3.8), mz: Math.round(lv * 1.8), str: Math.round(lv * 0.35), bj_per: Math.floor(lv / 70) },
        unarmed: { gj: Math.round(lv * 3.4), mz: Math.round(lv * 1.6), str: Math.round(lv * 0.3), bj_per: Math.floor(lv / 80) }
    };
};
const C = WORLD.COMBAT;
const RI = "日轮：每层攻击+3%、暴击+2%，上限4层";
function gainRi(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "rilun", "日轮", 4, { prop: { gj_per: 3, bj_per: 2 }, duration: 15000, desc: RI });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 30) gainRi(me, 1);
};
this.pfm = {
    tunri: {
        name: "吞日",
        distime: 10000, mp: 70, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "rilun");
            if (n > 0) C.take(me, "rilun");
            me.send_room("<hiz>$N喉间滚出一声低低的鸣响，一口咬落在$n的肩头，齿缝间透出暗金的光——像真有什么滚烫的东西被咽了下去。</hiz>", target);
            let sh = C.hit(me, target, { gj: me.gj * (1.15 + n * 0.2 + lv / 4500), no_parry: n > 0, attack_msg: "" });
            if (sh > 0) me.do_recover(Math.round(sh * 0.3));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一口吞日：造成伤害并把所造伤害的 30% 化为自身气血；耗尽【日轮】，每层 +20% 威力，有日轮时无视招架。"; }
    },
    shixing: {
        name: "噬星",
        distime: 16000, mp: 110, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "rilun");
            me.send_room("<hiz>$N仰首张口，一股阴冷的气流自四面倒卷而来，在场之人身上各有一缕精气被生生扯了出来，没入$N口中——「噬星」。</hiz>", target);
            let got = 0;
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                let s = C.hit(me, e, { gj: me.gj * (0.8 + n * 0.1 + lv / 5000), attack_msg: "" });
                if (s > 0) got += s;
            }
            if (got > 0) me.do_recover(Math.round(got * 0.2));
            gainRi(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "张口吸噬至多 3 名敌人，汲取所造伤害总和的 20% 回复气血，并凝 1 层【日轮】（每层攻击+3%、暴击+2%，上限4层）。"; }
    },
    shiyue: {
        name: "蚀月",
        distime: 24000, mp: 120, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N没有冲$n的皮肉去，只在$n周身虚虚咬了一口——那一口像咬在月亮边上，$n身上登时缺了一小块，气力顺着缺口往外淌。</hiz>", target);
            let list = WORLD.XZ.enemies(me, 2);
            for (let e of list) {
                if (e.hp <= 0) continue;
                WORLD.XZ.debuff(e, "xz_shiyue", "蚀月", 10000, { gj_per: -18, mz_per: -15, fy_per: -15 }, "蚀月：筋骨气力被啃去一截，攻击、命中、防御俱降");
                C.dot(e, me, { id: "xz_shiyue_dot", name: "月蚀", dmg: Math.round(me.gj * (0.22 + lv / 9000)), count: 3, every: 4000, desc: "月蚀：精气自缺口外泄，每息损失气血", tick_msg: "<hiz>$N肩头那块缺口又大了一线，有微光从中溢出。</hiz>" });
                if (e.hp <= 0) C.killCheck(me, e);
            }
            gainRi(me, 1);
        },
        query_desc: function (me, lv) { return "蚀月：使至多 2 名敌人在 10 秒内攻击-18%、命中-15%、防御-15%，并种下 3 段【月蚀】持续伤害；同时凝 1 层【日轮】。"; }
    }
};
