/* 青鸾乘风身法（蓝·遁身·青鸾）—— 风起于青萍之末，人乘于风上。 */
this.inherits(SKILL);
this.id = "qingluan_chengfeng";
this.name = "青鸾乘风身法";
this.grade = 2;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "青鸾步的进境。乘风一式，人借风力，出手更快、身法更轻；风刃一式，则是把闪避的弧度化成一道无形风刃——对手一刀砍空，风刃也应声而出。";
this.xuanzhu_desc = "来历：玄丘书院藏书阁的屋檐下挂着一串风铃，据说能听懂这路身法的人，听铃声便能听出风向。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 1.9), dex: Math.round(lv * 0.3), mz: Math.round(lv * 0.6) } };
};
this.recount_hook = true;
this.on_recount_dodge = function (me) { return 0; };
this.pfm = {
    chengfeng: {
        name: "乘风",
        distime: 18000, mp: 45, release_time: 400,
        use: function (me, target, lv) {
            me.send_room("<hig>$N衣袂一振，整个人像被一阵清风托了起来，进退之间比方才快了一线。</hig>");
            WORLD.XZ.buff(me, "xz_chengfeng", "乘风", 8000, { ds_per: 28, gjsd_per: 25, mz_per: 12 }, "乘风：身随心动");
        },
        query_desc: function (me, lv) { return "8秒内躲闪+28%、普攻速度+25%、命中+12%。战斗内外皆可用。"; }
    },
    fengren: {
        name: "风刃",
        distime: 20000, mp: 50, release_time: 400,
        use: function (me, target, lv) {
            me.send_room("<hig>$N衣袂无风自动，周身隐隐有细锐风声缠了一圈——「风刃」已成。</hig>");
            me.set_temp("fengren_ready", 1, 10000);
            me.add_status({ id: "xz_fengren", name: "风刃", duration: 10000, desc: "风刃：闪避成功后甩出一道无形风刃反击", override: 2 });
        },
        query_desc: function (me, lv) { return "10秒内每次成功闪避，都会甩出一道无形风刃反击对手。"; }
    }
};
this.on_dodge_over = function (me, attacker, par) {
    if (par && par.is_dodge && attacker && attacker.hp > 0 && me.query_temp("fengren_ready") && !par._fengren) {
        let lv = me.query_skill(this.id, 0);
        par._fengren = true;
        me.send_room("<hig>$N避过这一击的同时衣袖一甩，一道无形风刃嗤地切向$n！</hig>", attacker);
        me.do_attack({ target: attacker, gj: me.gj * (0.55 + lv / 6000), no_append_before: true, attack_msg: "", _fengren: true });
        me.end_attack(attacker);
    }
};
