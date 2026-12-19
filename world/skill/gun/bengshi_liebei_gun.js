/* 崩石裂碑棍（蓝·棍法·裂碑）—— 山道上挡路的石头，一棍下去没裂；第二棍才裂。第一棍不是白打的，是给它留一道缝。 */
this.inherits(SKILL);
this.id = "bengshi_liebei_gun";
this.name = "崩石裂碑棍";
this.grade = 2;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.desc = "渡虚渡口开山修栈道的石工们使出来的棍法。开山的人都懂一个道理：石头硬，不能硬碰，第一棍挑石纹最脆处先敲一道「碑痕」，第二棍顺着痕砸下去，再硬的碑也是一棍两断。这路棍法便是把这份石工的耐性搬到了人身上。";
this.xuanzhu_desc = "来历：渡口栈道边的半截石碑中间裂开一道笔直的缝，缝里长出一棵小树，石工说是被谁一棍震裂后留下的。";
this.query_enable_prop = function (lv) {
    return { club: { gj: Math.round(lv * 2.6), fy: Math.round(lv * 1.1), zj: Math.round(lv * 0.9) } };
};
const C = WORLD.COMBAT;
const HEN = "碑痕：每层使「崩石」威力提升并无视部分防御，上限2层";
this.pfm = {
    kaiwen: {
        name: "开纹",
        distime: 7000, mp: 30, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N眯眼找了找，一棍轻巧地敲在$n护身架子的纹路上，力道不重，却敲得极准——「开纹」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.8 + lv / 5800), attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.mark(target, "beihen", "碑痕", 2, HEN);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "轻敲一击，在目标身上敲出 1 道【碑痕】（上限2层，每层令「崩石」威力 +30% 并无视部分防御）。"; }
    },
    bengshi: {
        name: "崩石",
        distime: 13000, mp: 50, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "beihen");
            if (n < 1) { me.notify("石上无痕，崩不开。"); return false; }
            C.take(target, "beihen");
            me.send_room("<hic>$N双手持棍，顺着$n身上那道痕的重量狠狠砸落——「崩石」！一声闷响，像半座山裂在了原地。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + n * 0.3 + lv / 4900), no_parry: n >= 2, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标有【碑痕】：耗尽全部碑痕（上限2层），每层 +30% 威力；2层时无视招架。"; }
    }
};
