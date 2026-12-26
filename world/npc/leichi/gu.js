/* 司雷使·鼓 —— 古雷池首领：掌着一池的雷，鼓是自己，槌也是自己。 */
this.inherits(MONSTER);
this.set({
    name: "司雷使·鼓", gender: 1, score: 38,
    desc: "池心那块黑石上蹲着一个极壮的人，赤着上身，胸腹间画着一圈圈暗红色的雷纹，雷纹一直蔓延到两臂，没入掌心。他面前悬着一面没有鼓架的旧皮鼓，鼓面朝上，他自己便是那面鼓：每呼一口气，胸膛便隆起来，鼓面便跟着一颤，池上空那层紫云便滚过一声闷响。他抬眼瞧你：「你是来替我敲鼓的？」"
});
WORLD.XZ.monster(this, 2440, "boss");
this.skill_map(["force", 2440], ["club", 2400], ["parry", 2400], ["taiqing_ningxi_jing", 2440, "force"], ["dinghai_hunyuan_gun", 2440, "club"], ["qingyuan_shouxin_jue", 2440, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_leiti", "雷体", 999999, { gj_per: 20, gjsd_per: 15 }, "雷体：一身血肉皆作了雷的导体，出手更快更重");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.yinlei && this.hp <= this.max_hp * 0.6) {
        this.yinlei = true;
        this.remove_status("xz_leiti", true);
        this.send_room("<hio>司雷使·鼓忽然仰起头，一声低喝。头顶那层紫云应声裂开一道口子，一道粗白的天雷直直劈落，灌进他摊开的双掌——「引雷入池」！</hio>");
        WORLD.XZ.buff(this, "xz_tianlei", "天雷", 999999, { bj_per: 25, add_bjsh_per: 20, gj_per: 15 }, "天雷：掌中引下的那一道雷，暴击+25%、暴伤+20%、攻击+15%");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_zhenshe", name: "震慑", duration: 6000, downside: true, no_diff: true, override: 2, desc: "雷声震得耳中嗡鸣：招架、闪避下降", prop: { zj_per: -15, ds_per: -15 }, start_msg: "$n被那一声雷震得耳中长嗡，脚下发软，连抬臂挡一挡都觉得吃力。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.gu_n = (this.gu_n || 0) + 1;
    if (this.gu_n % 3 === 0) {
        target.send_room("<hir>司雷使·鼓手掌一翻，指缝间漏下一线紫电，直直点向$N头顶——「落雷」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.32), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0 && Math.random() < 0.25) {
            target.add_status({ id: "xz_luolei_ma", name: "雷击", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n周身一僵，头发齐齐竖了起来，一时动弹不得。" });
        }
    }
};
this.set_drop(
    { obj: "res/leizhu", min: 4, max: 6, odds: 10000 },
    { obj: "eq/leichi/chui", min: 1, max: 1, odds: 1600 },
    { obj: "eq/leichi/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/leichi/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/leichi/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#taiqing_ningxi_jing", min: 1, max: 1, odds: 500 },
    { obj: "book/book#chuanxiao_lieyun_shou", min: 1, max: 1, odds: 500 },
    { obj: "st/wudaoshi", min: 3, max: 5, odds: 10000 },
    { obj: "st/xuanjing", min: 280, max: 360, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 800 },
    { obj: "wen/yinlei", min: 1, max: 1, odds: 1000 }
);
