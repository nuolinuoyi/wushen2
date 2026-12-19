/* 镇岳伏魔棍（蓝·棍法/格御·镇山）—— 棍名伏魔，专打面有黑气的东西。 */
this.inherits(SKILL);
this.id = "zhenyue_fumogun";
this.name = "镇岳伏魔棍";
this.grade = 2;
this.can_enables = ["club", "parry"];
this.lianxi_level = 1;
this.desc = "镇山棍法的进境。棍法中添了「镇」意：对手越是身负负面邪气，棍下去越沉；而「金刚坐」一摆，整个人便如镇在岳上的顽石。";
this.xuanzhu_desc = "来历：赤梧山试炼洞口的石傀身上满是裂纹，每一道都是被这路棍法敲出来的。";
this.query_enable_prop = function (lv) {
    return {
        club: { zj: Math.round(lv * 1.3), fy: Math.round(lv * 1.1), gj: Math.round(lv * 1.3) },
        parry: { zj: Math.round(lv * 1.3), fy: Math.round(lv * 1.1) }
    };
};
const C = WORLD.COMBAT;
function countDownside(t) {
    if (!t.status) return 0;
    let n = 0;
    for (let s of t.status) if (s.downside) n++;
    return n;
}
this.pfm = {
    fumuo: {
        name: "伏魔",
        distime: 8000, mp: 45, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = countDownside(target);
            let mul = 1.2 + n * 0.22 + lv / 5000;
            me.send_room("<hiy>$N棍身一振，$W上的暗纹仿佛亮了一亮——魔头身上邪气越重，这一棍便压得越沉。</hiy>", target);
            C.hit(me, target, { gj: me.gj * mul, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "对身负负面状态的目标，每有一个状态威力提升22%。"; }
    },
    jingang: {
        name: "金刚坐",
        distime: 20000, mp: 60, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N将$W往地上一插，双膝微屈，摆出「金刚坐」的架势，周身如罩一口铜钟。</hiy>", target);
            let dur = 6000;
            WORLD.XZ.buff(me, "xz_jingang", "金刚坐", dur, { diff_sh_per: 28, fy_per: 20 }, "金刚坐：减伤28%、防御+20%");
            me.set_temp("reflect", { pct: 0.2, id: "xz_jingang" }, dur);
        },
        query_desc: function (me, lv) { return "6秒内减伤28%、防御+20%，并反震所受伤害的20%给攻击者（触发一次）。"; }
    }
};
