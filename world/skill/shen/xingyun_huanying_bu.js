/* 星陨幻影步（金·遁身·幻影）—— 星子落下来的时候是拖着影子的；人跑得够快，也能把影子落在身后。 */
this.inherits(SKILL);
this.id = "xingyun_huanying_bu";
this.name = "星陨幻影步";
this.grade = 3;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "观星台守台夜值的人见过一种异景：流星划过时，天幕上总像多拖了一道更淡的痕。这路身法便是把那道「淡痕」练成了实体——「幻影」一展，脚下拖出三道虚影，真假难辨；「流星步」踏着虚影抢进，快得让人看不清来路；「星残」最是狠绝：那三道残影不散，谁碰了它们，谁就得替它们挨这一记。";
this.xuanzhu_desc = "来历：观星台顶有一块被星子砸出的凹坑，坑边脚印浅浅，只有进去的，没有出来的。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 2.7), mz: Math.round(lv * 1.0), bj_per: Math.floor(lv / 90), dex: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const HUA = "幻影：每层使「流星步」威力提升，上限3层";
this.on_dodge_over = function (me, attacker, par) {
    if (!par || !par.is_dodge || !attacker || attacker.hp <= 0 || !this.is_enable(me)) return;
    let lv = me.query_skill(this.id, 0);
    if (me.query_temp("xz_huanying") && me.random(100) < 65) {
        C.selfStack(me, "huanying", "幻影", 3, { duration: 12000, desc: HUA });
        me.send_room("<hiz>$N方才站着的地方留下一道淡得几乎看不见的影子，那道影子反手一指点向$n的后心。</hiz>", attacker);
        me.do_attack({ target: attacker, gj: me.gj * (0.55 + lv / 6000), no_append_before: true, attack_msg: "" });
        me.end_attack(attacker);
    }
    if (me.query_temp("xz_xingcan")) {
        attacker.send_room("<hir>残影被$n一掌拍散，却在散开的一瞬炸成满手星屑，反溅了$n一脸！</hir>", me);
        attacker.damage2(Math.round(me.gj * (0.45 + lv / 5000)), me);
        if (attacker.hp <= 0) { C.killCheck(me, attacker); return; }
        me.do_recover(Math.round(me.max_hp * 0.03));
    }
};
this.pfm = {
    huanying: {
        name: "幻影",
        distime: 20000, mp: 80, release_time: 300, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N足尖一转，身后同时拖出三道半透明的残影，皆与$N一般姿势，连衣角飘动的方向都一模一样——「幻影」。</hiz>");
            me.set_temp("xz_huanying", 1, 10000);
            WORLD.XZ.buff(me, "xz_huanying_st", "幻影", 10000, { ds_per: 35, mz_per: 10 }, "幻影：躲闪+35%、命中+10%，闪避成功后残影追击");
            for (let i = 0; i < 2; i++) C.selfStack(me, "huanying", "幻影", 3, { duration: 12000, desc: HUA });
        },
        query_desc: function (me, lv) { return "10秒内【幻影】：躲闪+35%、命中+10%，每次闪避成功后残影自动追击（0.55 威力）；聚 2 层【幻影】。战斗内外皆可用。"; }
    },
    liuxing: {
        name: "流星步",
        distime: 12000, mp: 70, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "huanying");
            if (n > 0) C.take(me, "huanying");
            me.send_room("<hiz>$N脚踏残影抢进，身形快成一线流光，$n只觉眼前一花，心口已挨了一记——「流星步」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + n * 0.22 + lv / 5000), no_dodge: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "抢进一击：无视闪避，每层【幻影】+22% 威力（上限3层），并耗尽幻影。"; }
    },
    xingcan: {
        name: "星残",
        distime: 30000, mp: 130, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N缓缓吐出一口气，身后三道残影忽然凝实了几分，每一道都在无声地笑着——「星残」。</hiz>");
            me.set_temp("xz_xingcan", 1, 8000);
            WORLD.XZ.buff(me, "xz_xingcan_st", "星残", 8000, { ds_per: 20 }, "星残：躲闪+20%，闪避后反震星屑并回复3%气血");
        },
        query_desc: function (me, lv) { return "8秒内【星残】：躲闪+20%；每次闪避成功都会以星屑反震攻击者（0.45 威力）并回复 3% 气血。战斗内外皆可用。"; }
    }
};
