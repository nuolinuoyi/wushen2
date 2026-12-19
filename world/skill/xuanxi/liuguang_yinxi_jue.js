/* 流光引息诀（蓝·玄息·流光）—— 流光不只是跑得快，是别人一口气还没喘匀，你已经把下一口真气提上来了。 */
this.inherits(SKILL);
this.id = "liuguang_yinxi_jue";
this.name = "流光引息诀";
this.grade = 2;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.desc = "玄都内城管事的老太监传下来的一门口诀，本是给守夜人续灯油时提神的，后来被一位内家高手改了七成：「引息」不向外求，只把散在四肢百骸里的碎气一口一口引回丹田，气海里那盏将熄未熄的灯便又亮了一亮；「流光」一开，经脉里的真气走得比念头还快，出手、踏步、换招，都比旁人多抢半步。";
this.xuanzhu_desc = "来历：玉阙崩阶的石缝里生着一种夜里会发光的苔，老内侍说那是守夜人一口一口呵出来的气。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 230), con: Math.round(lv * 0.5), max_hp: Math.round(lv * 18), dazuo_per: Math.floor(lv / 60), mp_per: Math.floor(lv / 90) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    yinxi: {
        name: "引息",
        distime: 12000, mp: 0, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            let m = Math.round(me.max_mp * 0.22 + lv * 4);
            me.send_room("<hig>$N双目微阖，周身散着的碎气像被一根看不见的线牵着，一缕缕回到丹田，额角那点疲色肉眼可见地褪了下去。</hig>");
            me.add_mp(m);
            WORLD.XZ.buff(me, "xz_yinxi", "引息", 8000, { expend_mp_per: 12, mp_per: 8 }, "引息：绝招耗气-12%、内力上限+8%");
        },
        query_desc: function (me, lv) { return "立刻回复约 22% 内力，并在 8 秒内使绝招耗气-12%、内力上限+8%。不耗内力，战斗内外皆可用。"; }
    },
    liuguang: {
        name: "流光",
        distime: 14000, mp: 50, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hig>$N足尖在原地轻轻一点，身形在原地模糊了一瞬，像一道被拉长了的灯影——气行如流，招出如光。</hig>");
            WORLD.XZ.buff(me, "xz_liuguang", "流光", 10000, { gjsd_per: 15, mz_per: 12 }, "流光：普攻速度+15%、命中+12%");
        },
        query_desc: function (me, lv) { return "10秒内【流光】：普攻速度+15%、命中+12%。战斗内外皆可用。"; }
    }
};
