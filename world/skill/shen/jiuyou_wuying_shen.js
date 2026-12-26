/* 九幽无影身（蓝·遁身/索法·幽影）—— 无影之人，你打不着；影缚之人，你跑不了。 */
this.inherits(SKILL);
const C = WORLD.COMBAT;
this.id = "jiuyou_wuying_shen";
this.name = "九幽无影身";
this.grade = 2;
this.can_enables = ["dodge", "whip"];
this.lianxi_level = 1;
this.desc = "幽影步的进境。无影一开，身形快得连影子都追不上，每避过一击，丹田便凭空生出一缕玄息；影缚一出，脚下的影子反过来缠住对手的脚踝，叫他一头栽在地上。";
this.xuanzhu_desc = "来历：幽泉教中传言，白阿九教主亲自出手时，地上是没有影子的。";
this.query_enable_prop = function (lv) {
    return {
        dodge: { ds: Math.round(lv * 1.9), dex: Math.round(lv * 0.3), mz: Math.round(lv * 0.6) },
        whip: { mz: Math.round(lv * 1.3), gj: Math.round(lv * 1.2), ds: Math.round(lv * 0.8) }
    };
};
this.on_dodge_over = function (me, attacker, par) {
    if (par && par.is_dodge && me.query_temp("wuying_ready")) {
        let mp = Math.round(me.max_mp * 0.03) + 15;
        me.add_mp(mp);
    }
};
this.pfm = {
    wuying: {
        name: "无影",
        distime: 18000, mp: 45, release_time: 400,
        use: function (me, target, lv) {
            me.send_room("<hig>$N身形一晃，人已在三步之外——再看地上，影子还留在原地没跟上。</hig>", target);
            WORLD.XZ.buff(me, "xz_wuying2", "无影", 8000, { ds_per: 30, mz_per: 15 }, "无影：闪避提升，闪避成功回复内力");
            me.set_temp("wuying_ready", 1, 8000);
        },
        query_desc: function (me, lv) { return "8秒内躲闪+30%、命中+15%，此间每次成功闪避都会回复少量内力。"; }
    },
    yingfu: {
        name: "影缚",
        distime: 16000, mp: 50, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N脚尖一踏，$n脚下的影子忽然活了过来，像黑蛇一样缠上$n的脚踝，猛地一收！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (0.85 + lv / 5000), attack_msg: "" });
            if (target.hp > 0 && me.random(100) < 55 + Math.floor(lv / 50)) {
                target.add_status({ id: "xz_busy", name: "影缚", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被自己的影子死死缠住，一个趔趄摔在地上。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "引影缠足，造成伤害并有较高几率令目标忙乱3秒。"; }
    }
};
