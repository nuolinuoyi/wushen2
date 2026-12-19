/* 走壁临渊步（蓝·身法·壁影）—— 墟海无岸，旧栈道贴着崖壁悬了百里；走过的人说，脚底下不是路，是一口气。 */
this.inherits(SKILL);
this.id = "zoubi_linyuan_bu";
this.name = "走壁临渊步";
this.grade = 2;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "墟海边的旧栈道年久失修，木板朽了一半，山风一过就贴着崖壁晃。守栈的老妪教人走这条路，从不让人看脚下，只让数自己的呼吸：一闪，一贴，人便像一张纸贴在崖壁上，留下个淡淡的「壁影」。壁影叠得越多，脚下越稳；待到要出手时，一脚蹬壁，人从崖上翻落，把攒下的壁影尽数踩进对手怀里。";
this.xuanzhu_desc = "来历：墟海落槎滩的崖壁上有一串浅浅的脚印，从潮线一直走到云里，最后一个脚印只有半个，像是走到那里时，人已经不再需要路了。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 1.5), mz: Math.round(lv * 0.75), dex: Math.round(lv * 0.25), gj_per: Math.floor(lv / 150) } };
};
const C = WORLD.COMBAT;
const BIYING = "壁影：每层攻击+3%、命中+2%，上限3层；「临渊」可将其尽数踩出";
this.on_dodge_over = function (me, attacker, par) {
    if (!par || !par.is_dodge || !this.is_enable(me)) return;
    if (me.random(100) < 50) {
        C.selfStack(me, "biying", "壁影", 3, { prop: { gj_per: 3, mz_per: 2 }, duration: 12000, desc: BIYING });
    }
};
this.pfm = {
    tabi: {
        name: "踏壁",
        distime: 7000, mp: 30, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N脚尖在身侧虚虚一点，仿佛那里真有一面墙；人借这一点之势折向$n，一脚贴着地扫出——「踏壁」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5200), attack_msg: "" });
            C.selfStack(me, "biying", "壁影", 3, { prop: { gj_per: 3, mz_per: 2 }, duration: 12000, desc: BIYING });
            WORLD.XZ.buff(me, "xz_tabi_st", "踏壁", 6000, { gjsd_per: 15, mz_per: 12 }, "踏壁：普攻速度+15%、命中+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "借壁一踏：造成伤害并凝 1 层【壁影】；6秒内普攻速度+15%、命中+12%。"; }
    },
    linyuan: {
        name: "临渊",
        distime: 13000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "biying");
            if (n < 1) { me.notify("脚下无壁，踩不出这一步。"); return false; }
            C.take(me, "biying");
            me.send_room("<hic>$N纵身跃起，半空中像是看见了崖下那条旧栈道，攒下的" + n + "层壁影一层叠一层踩下去，脚脚都落在$n胸前——「临渊」！</hic>", target);
            let kicks = 2 + n;
            for (let i = 0; i < kicks; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.5 + lv / 7000 + (i === kicks - 1 ? 0.2 : 0)), attack_msg: "" });
            }
            if (target.hp > 0 && n >= 2 && me.random(100) < 35) {
                target.add_status({ id: "xz_linyuan_busy", name: "踏渊", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被最后一脚踩得胸口一闷，脚下竟像真悬了空，一时不敢动弹。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【壁影】≥1层：耗尽壁影，连踢 2+层数 脚（末脚+20%威力）；层数≥2时 35% 令目标忙乱 1.5 秒。"; }
    }
};