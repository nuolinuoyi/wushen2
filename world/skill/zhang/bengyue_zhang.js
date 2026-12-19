/* 崩岳掌（蓝·拳掌·撼岳）—— 崩岳三连，快、准、狠；打出的每一掌，都在掌心里攒下一分「劲」。 */
this.inherits(SKILL);
this.id = "bengyue_zhang";
this.name = "崩岳掌";
this.grade = 2;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "开碑掌的进境。掌法至此有了「劲」——每一掌拍实，劲力便往掌心里沉淀一分，六分劲满，再出手时掌风都带着闷雷。";
this.xuanzhu_desc = "来历：赤梧山有一句老话：「崩岳不靠蛮力，靠的是掌心里那口气。」";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 1.9), mz: Math.round(lv * 1.0), str: Math.round(lv * 0.2) } };
};
const C = WORLD.COMBAT;
const JIN = { prop: { gj_per: 3 }, desc: "内劲：每层+3%攻击，上限6层" };
this.on_attack_over = function (me, target, par, sh) {
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && this.is_enable(me) && me.random(100) < 45) {
        WORLD.XZ.gain(me, "jin", "内劲", 6, JIN.desc);
    }
};
this.pfm = {
    bengyue: {
        name: "崩岳",
        distime: 9000, mp: 40, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N双掌一错，三掌连环拍出，一掌比一掌沉，最后一掌拍出时，空气里炸开一声闷响。</hiy>", target);
            C.hits(me, target, 3, function (i) { return { gj: me.gj * (0.45 + i * 0.1 + lv / 7000), attack_msg: "" }; });
            if (C.count(me, "jin") < 6) WORLD.XZ.gain(me, "jin", "内劲", 6, JIN.desc);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "三连掌，一掌重过一掌，并使【内劲】凝聚1层。"; }
    },
    neijin: {
        name: "内劲",
        distime: 18000, mp: 30, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hig>$N垂手肃立，一口气自丹田沉下，沿双臂缓缓运至掌心——掌心里像攥了一团火。</hig>");
            for (let i = 0; i < 2; i++) WORLD.XZ.gain(me, "jin", "内劲", 6, JIN.desc);
            WORLD.XZ.buff(me, "xz_neijin", "劲贯掌心", 6000, { mz_per: 10 }, "内劲护掌，命中提升");
        },
        query_desc: function (me, lv) { return "凝聚2层【内劲】（每层+3%攻击，上限6层），6秒内命中+10%。战斗内外皆可用。"; }
    }
};
