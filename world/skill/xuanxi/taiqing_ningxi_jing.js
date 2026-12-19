/* 太清凝息经（金·玄息·凝息）—— 一口气吸进来，先别急着吐；把它在丹田里坐一坐，坐实了，才是一口能用的气。 */
this.inherits(SKILL);
this.id = "taiqing_ningxi_jing";
this.name = "太清凝息经";
this.grade = 3;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.desc = "渡虚渡口一带的行商常年要翻云梦泽的雾障，走多了便带上了这门吐纳法。它不教人怎么打，只教人怎么「坐」：一呼一吸之间把散在四肢百骸的灵机慢慢收拢，坐成一颗悬在丹田里的「息珠」；息珠越圆，气越绵长，出手越沉——等息珠坐满三转，可以一口吐出去，也可以一口吞回来。";
this.xuanzhu_desc = "来历：渡口茶棚的旧柱子上刻着几道深浅不一的横线，跑船的说那是历年雾季的记数，横线尽头刻着三个很小的字：气宜长。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 8), mp: Math.round(lv * 5), fy: Math.round(lv * 1.3), diff_sh_per: Math.floor(lv / 90), releasetime_per: Math.floor(lv / 100) } };
};
const C = WORLD.COMBAT;
const XI = "息珠：每层攻击+4%、减伤+2%，上限3层；「一息」可将其一口吐出";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !(sh > 0)) return;
    if (me.random(100) < 30) {
        C.selfStack(me, "xizhu", "息珠", 3, { prop: { gj_per: 4, diff_sh_per: 2 }, duration: 15000, desc: XI });
    }
};
this.pfm = {
    tuxi: {
        name: "吐息",
        distime: 8000, mp: 50, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N张口吐出一口绵长的白气，白气凝而不散，似箭非箭，直取$n眉心——「吐息」。</hiy>", target);
            let n = C.count(me, "xizhu");
            C.hit(me, target, { gj: me.gj * (0.85 + n * 0.15 + lv / 5600), attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一口真气吐出伤敌，每层【息珠】+15% 威力。"; }
    },
    yixi: {
        name: "一息",
        distime: 18000, mp: 70, release_time: 300,
        use: function (me, target, lv) {
            let n = C.take(me, "xizhu");
            WORLD.XZ.buff(me, "xz_yixi_st", "一息", 10000, { gj_per: 12 + n * 6, diff_sh_per: 10 }, "一息：绵长的一口气，攻守俱在一呼一吸之间");
            me.do_recover(Math.round(me.max_hp * (0.08 + n * 0.03)));
            me.add_mp(Math.round(me.max_mp * (0.1 + n * 0.04)));
            me.send_room("<hiy>$N长长地呼出一口气，又缓缓吸满。这一呼一吸之间，面色红润了几分，眼中精光却更盛——「一息」。</hiy>");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "吐出全部【息珠】（上限3层）：回复气血 8%+3%/层、内力 10%+4%/层，10 秒内攻击 +12%+6%/层、减伤 +10%。"; }
    },
    ningxi: {
        name: "凝息",
        distime: 30000, mp: 90, release_time: 400,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N盘膝虚坐，双手在丹田前拢圆，一吸之间四野的灵机都朝这里微微偏了一偏——「凝息」。</hiy>");
            for (let i = 0; i < 3; i++) C.selfStack(me, "xizhu", "息珠", 3, { prop: { gj_per: 4, diff_sh_per: 2 }, duration: 15000, desc: XI });
            WORLD.XZ.buff(me, "xz_ningxi_st", "凝息", 12000, { fy_per: 18, diff_downside_per: 30 }, "凝息：气沉丹田，防御+18%、抵抗负面+30%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "立刻凝满 3 层【息珠】，并在 12 秒内防御 +18%、抵抗负面 +30%。"; }
    }
};
