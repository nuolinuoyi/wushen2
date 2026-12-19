/* 垣主·天枢 —— 紫微墟首领：这座按星图排的城，第一块砖是他放的，最后一块砖也是他守的。 */
this.inherits(MONSTER);
this.set({
    name: "垣主·天枢", gender: 1, score: 38,
    desc: "天垣正中立着一位白袍老者，须发皆白，腰间悬着一枚暗金色的星印，印上纹路与满城街巷的走向一一相合。他身后是一片不设屋顶的高台，抬头就是天；他站在台上，天的正中枢星便正好悬在他头顶。老人低头看了看脚下的空城，又抬头看你，声音里听不出悲喜：「城是我按星图排的，排了一辈子。如今星还在，城空了——你说，是星错了，还是城错了？」"
});
WORLD.XZ.monster(this, 2790, "boss");
this.skill_map(["force", 2790], ["sword", 2750], ["parry", 2750], ["taiwei_wenxin_pian", 2790, "force"], ["qingming_wentian_jian", 2790, "sword"], ["buzhou_yutian_jue", 2790, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_yuanyou", "垣佑", 999999, { ds_per: 20, diff_sh_per: 15 }, "垣佑：满城街巷皆按星位护持于身，躲闪+20%、减伤+15%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.daoyuan && this.hp <= this.max_hp * 0.65) {
        this.daoyuan = true;
        this.remove_status("xz_yuanyou", true);
        this.send_room("<hio>垣主·天枢把腰间星印往地上一按，满城的空巷轰然亮起，街连着巷、巷连着垣，一层一层叠上天空，最终竟倒悬在众人头顶——「星垣倒悬」！</hio>");
        WORLD.XZ.buff(this, "xz_daoyuan_st", "倒垣", 999999, { gj_per: 30, gjsd_per: 25, mz_per: 15 }, "倒垣：整个城垣倒过来替他出手了");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_shiwei", name: "失位", duration: 6000, downside: true, no_diff: true, override: 2, desc: "头顶倒悬的城垣晃得人脚下无根：命中、招架下降", prop: { mz_per: -20, zj_per: -15 }, start_msg: "$n抬头一望，头顶竟倒悬着一整座城，$n只觉脚下一虚，连自己站在哪个星位上都不知道了。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.yuan_n = (this.yuan_n || 0) + 1;
    if (this.yuan_n % 4 === 0) {
        target.send_room("<hir>垣主·天枢并指一引，天垣上空一线星芒直坠而下，正打在$N天灵——「垣击」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.35), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_yuanji", "垣击", 6000, { fy_per: -10, ds_per: -8 }, "垣击：被坠下的星芒砸得七荤八素，防御、闪避俱降");
    }
};
this.set_drop(
    { obj: "res/ziwei_sha", min: 4, max: 6, odds: 10000 },
    { obj: "eq/ziwei/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/ziwei/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/ziwei/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/ziwei/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#zhoutian_chanxing_suo", min: 1, max: 1, odds: 350 },
    { obj: "book/book#tunxu_shijie_jue", min: 1, max: 1, odds: 350 },
    { obj: "book/book#buzhou_yutian_jue", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 4, max: 6, odds: 10000 },
    { obj: "st/xuanjing", min: 360, max: 460, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 2, odds: 900 }
);
