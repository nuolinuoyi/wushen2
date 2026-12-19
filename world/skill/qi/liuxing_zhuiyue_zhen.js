/* 流星追月针（蓝·器诀·流星）—— 针出如流星，一线追月；月亮跑得再快，也快不过有心人。 */
this.inherits(SKILL);
this.id = "liuxing_zhuiyue_zhen";
this.name = "流星追月针";
this.grade = 2;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "西苑药圃的老花匠年轻时做过走江湖的暗器手，后来洗手不干了，只偶尔在晒药时教后辈几手：「流星」一扬手便是四点寒星，去势有先后，落处却是一个点上；「追月」那一针最不讲理，钉的是人后心，封的是伤口愈合的那口气——中了这一针，再好的金创药也先得等它散了药性。";
this.xuanzhu_desc = "来历：西苑荒圃里有一株枯死的月见草，花心嵌着一枚生锈的铁针。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 1.9), mz: Math.round(lv * 1.4), dex: Math.round(lv * 0.2), bj_per: Math.floor(lv / 120) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    liuxing: {
        name: "流星",
        distime: 6000, mp: 30, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hig>$N手腕一翻，指缝间四点寒星接连射出，去势有先后，落处却在同一处——「流星」。</hig>", target);
            C.hits(me, target, 4, function (i) { return { gj: me.gj * (0.3 + lv / 9000), mz: me.mz * 1.1, is_throwing: true, attack_msg: "" }; });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "四连暗器，命中略增，适合叠暴击与追击残血。"; }
    },
    zhuiyue: {
        name: "追月",
        distime: 14000, mp: 70, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hig>$N拇指与中指一扣，一枚细针无声无息地没入$n背心，针尾只晃了一晃，便像一颗钉进夜空的星——「追月」。</hig>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + lv / 5000), mz: me.mz * 1.3, is_throwing: true, no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "heal_ban", name: "血止", duration: 6000, downside: true, no_diff: true, override: 2, desc: "追月针封住气血：6秒内无法回复气血", start_msg: "$n伤口周围泛起一圈青白，气血竟一时提不上来。" });
                WORLD.XZ.debuff(target, "xz_zhuiyue", "针封", 6000, { zj_per: -15, ds_per: -10 }, "追月针封：招架与躲闪下降");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "无视闪避的一针：6秒内禁止目标回复气血，并使其招架-15%、躲闪-10%。"; }
    }
};
