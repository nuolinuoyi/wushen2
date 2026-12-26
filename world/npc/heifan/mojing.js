/* 黑帆寨主·莫鲸 —— 黑帆水寨首领：毒镖 DoT；火药桶延时爆炸；半血狂暴。 */
this.inherits(MONSTER);
this.set({
    name: "黑帆寨主·莫鲸", gender: 1, score: 28,
    desc: "披黑斗篷的男人转过身来，脸上有一道从眉骨划到下颌的旧疤，疤肉被海风吹得发亮。他的斗篷下摆用铜钉缀着几块鱼骨，走动时叮叮相碰。他左手握着一只鹿皮囊，囊口露着半截发青的镖尾；右手按在刀柄上，那把刀的刀鞘上刻满了细密的水纹，是当年某艘商船的船礼。"
});
WORLD.XZ.monster(this, 520, "boss");
this.skill_map(["bite", 520], ["parry", 480], ["force", 480], ["dodge", 480], ["blade", 520], ["duanyue_liedao", 520, "blade"], ["canyue_kuaidao", 520, "blade"], ["chiwu_liantijue", 480, "force"]);
this.dart_n = 0;
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.dart_n++;
    if (this.dart_n % 4 === 1) {
        target.send_room("<hir>莫鲸左手一扬，一枚毒镖破空而至！</hir>", this);
        target.damage2(Math.round(this.gj * 0.6), this);
        WORLD.COMBAT.dot(target, this, { id: "du_biao", name: "毒镖", dmg: Math.round(this.gj * 0.5), count: 4, every: 4000, desc: "毒镖入肉：每息流血并灼痛" });
        WORLD.COMBAT.killCheck(this, target);
    }
    if (this.hp <= this.max_hp * 0.5 && this.dart_n % 5 === 0) {
        const d = Math.round(this.gj * 2.2);
        const tgt = target;
        this.send_room("<hiy>莫鲸一脚踢翻身旁的火药桶，桶口嗤嗤地冒着火星！</hiy>");
        const boss = this; this.call_out(function () {
            if (!tgt.hp || !tgt.environment) return;
            tgt.send_room("<hir>火药桶轰然炸响，碎木与火光劈头盖脸地砸了下来！</hir>");
            tgt.damage2(d, boss);
            WORLD.COMBAT.killCheck(boss, tgt);
        }, 3200);
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    if (!this.rage && this.hp <= this.max_hp * 0.5) {
        this.rage = true;
        this.send_room("<hir>莫鲸抹了一把脸上的血，仰天大笑：「好！好！老子等这一天等了十年！」他扯掉黑斗篷，周身的杀气陡然暴涨！</hir>");
        WORLD.XZ.buff(this, "mojing_kuang", "狂暴", 60000, { gj_per: 30, ds_per: 20 }, "半血狂暴：攻击提高 30%，躲闪提高 20%");
    }
};
this.set_drop(
    { obj: "res/haichen_tie", min: 3, max: 5, odds: 10000 },
    { obj: "eq/heifan/qiang", min: 1, max: 1, odds: 1600 },
    { obj: "eq/heifan/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/heifan/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/heifan/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#lieyun_chuanxiao", min: 1, max: 1, odds: 700 },
    { obj: "book/book#zhenyue_fumogun", min: 1, max: 1, odds: 700 },
    { obj: "book/book#xuanqiu_qijue", min: 1, max: 1, odds: 600 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 },
    { obj: "wen/manxue", min: 1, max: 1, odds: 1200 }
);
