/* 太微清心诀（蓝·玄息·太微玄息）—— 心清则气正，气正则万邪不侵。 */
this.inherits(SKILL);
this.id = "taiwei_qingxin";
this.name = "太微清心诀";
this.grade = 2;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 0.5;
this.desc = "青冥吐纳法的进境。修行者至此，学的已不只是纳气，更是「清心」——心一清，缠身的负面状态便如雪遇朝阳；再运一周天，玄息流转，攻守皆长。";
this.xuanzhu_desc = "来历：太微观藏书楼有一卷《清心诀》手抄本，书的边角被翻得起了毛，没人知道是谁的笔迹。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 180), con: Math.round(lv * 0.4), max_hp: Math.round(lv * 14), diff_downside_per: Math.floor(lv / 100) } };
};
this.pfm = {
    qingxin: {
        name: "清心",
        distime: 20000, mp: 50, release_time: 500, use_type: 0,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N眉宇间一片澄明，纷杂念头尽数褪去，周身笼罩着的不祥之气也随之一扫而空。</hiw>");
            me.clear_downside(true);
            me.add_status({ id: "xz_qingxin", name: "清心", duration: 4000, no_diff: true, override: 2, prop: { diff_downside_per: 100 }, desc: "清心：短暂免疫负面状态" });
            me.do_recover(Math.round(me.max_hp * 0.18));
        },
        query_desc: function (me, lv) { return "驱散自身所有负面状态，回复18%气血，并在4秒内大幅提升负面状态抵抗。"; }
    },
    zhoutian: {
        name: "周天",
        distime: 22000, mp: 40, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N引导玄息自丹田起，过十二重楼，沿周天运转一遭，再归气海——周身一阵温热。</hiw>");
            me.add_mp(Math.round(me.max_mp * 0.2));
            WORLD.XZ.buff(me, "xz_zhoutian", "周天", 8000, { gj_per: 15 + Math.floor(lv / 60), mz_per: 8 }, "周天运转：攻命提升");
        },
        query_desc: function (me, lv) { return "恢复20%内力，8秒内攻击提升15%以上、命中+8%。战斗内外皆可用。"; }
    }
};
