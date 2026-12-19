/* 玄丘青鸾遁（金·遁身·青鸾）—— 青鸾一遁，千里不留痕；风卷残云，一羽可扫千军。 */
this.inherits(SKILL);
this.id = "xuanqiu_qingluan_dun";
this.name = "玄丘青鸾遁";
this.grade = 3;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "玄丘书院身法真传。青鸾遁一展，脱尽束缚、避尽来招；风卷残云一旋，羽翼之风化作刀锋扫向四面；翔空一境，人悬于半空，羽风环绕，敌手只恨够不着。";
this.xuanzhu_desc = "来历：书院山长陆知白年轻时游历朔风古道，遇雪崩而不伤，归来后写成了这路身法。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 2.6), dex: Math.round(lv * 0.4), mz: Math.round(lv * 0.8) } };
};
const C = WORLD.COMBAT;
this.on_dodge_over = function (me, attacker, par) {
    if (par && par.is_dodge && attacker && attacker.hp > 0 && me.query_status("sky_field") > 0 && !par._qingluan) {
        let lv = me.query_skill(this.id, 0);
        par._qingluan = true;
        me.send_room("<hig>$N身形一旋，足下羽风一卷，顺势化作一道风刃劈向$n。</hig>", attacker);
        me.do_attack({ target: attacker, gj: me.gj * (0.5 + lv / 6000), no_append_before: true, attack_msg: "", _qingluan: true });
        me.end_attack(attacker);
    }
};
this.pfm = {
    qingluandun: {
        name: "青鸾遁",
        distime: 26000, mp: 90, release_time: 300,
        use: function (me, target, lv) {
            me.remove_status("busy", true); me.is_busy = 0;
            me.remove_status("seal_pfm", true);
            me.send_room("<hiw>$N身形一淡，原地只留下一片青色尾羽，人已借风遁出三尺之外——「青鸾遁」！</hiw>", target);
            me.set_temp("immune_hit", 1, 5000);
            WORLD.XZ.buff(me, "xz_qingluandun", "青鸾遁", 8000, { ds_per: 40, mz_per: 20 }, "青鸾遁：身轻如羽");
        },
        query_desc: function (me, lv) { return "解除忙乱与封招，5秒内免疫下一次伤害，8秒内躲闪+40%、命中+20%。"; }
    },
    fengjuan: {
        name: "风卷残云",
        distime: 16000, mp: 110, release_time: 600,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N单足点地，身形旋成一道青影，羽风自袖间呼啸而出——风卷残云，方圆之内尽是利刃般的风！</hiw>", target);
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (1.0 + lv / 5000), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "旋身卷风，攻击至多4名敌人。"; }
    },
    xiangkong: {
        name: "翔空",
        distime: 32000, mp: 130, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N足下一蹬，竟凭空拔起两丈，衣袂招展悬在半空——羽风绕身不绝，俯视之下，$n已如蝼蚁。</hiw>", target);
            me.add_status({
                id: "sky_field", name: "翔空", override: 2, duration: 8000, desc: "翔空：每2秒风伤敌人并提高自身躲闪", start_msg: "",
                prop: { ds_per: 20 },
                on_interval: function (t) {
                    let lv2 = t.query_skill("xuanqiu_qingluan_dun", 0);
                    for (let e of WORLD.XZ.enemies(t, 3)) {
                        if (e.hp <= 0) continue;
                        e.send_room("<hic>头顶羽风一阵急旋，无数细羽如刃而落，$N避之不及。</hic>");
                        e.damage2(Math.round(t.gj * (0.32 + lv2 / 6000)), t);
                        if (e.hp <= 0) C.killCheck(t, e);
                    }
                }
            });
        },
        query_desc: function (me, lv) { return "展开【翔空】领域8秒：躲闪+20%，每2秒以羽风伤敌至多3人，期间闪避成功会顺势反击。"; }
    }
};
