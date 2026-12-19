/* 守圃人·樗 —— 悬圃残苑首领：一位把自己种进土里的老园丁。根扎得极深，藤缠得极紧，他日日夜夜只守着那一畦药。 */
this.inherits(MONSTER);
this.set({
    name: "守圃人·樗", gender: 1, score: 38,
    desc: "圃心最深处立着一棵人高的老树，树干是一个人的形状：肩背微微佝偻，两臂垂着，臂上抽出的新藤缠了一圈又一圈。老树的腰间挂着一只早已朽烂的竹篓，篓里还能认出几截发黑的药锄木柄。树皮下隐约透出一张老人的脸，眼睛半闭，嘴唇轻轻动着，像是在念一段除草的老经。你踩碎一片药叶，那双眼睛便缓缓睁开了。"
});
WORLD.XZ.monster(this, 2590, "boss");
this.skill_map(["force", 2590], ["club", 2550], ["parry", 2550], ["taiqing_ningxi_jing", 2590, "force"], ["dinghai_hunyuan_gun", 2590, "club"], ["buzhou_yutian_jue", 2590, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_genshen", "根深", 999999, { fy_per: 25, diff_sh_per: 15 }, "根深：根须早已扎穿石台，防御+25%、减伤+15%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.tengfu && this.hp <= this.max_hp * 0.6) {
        this.tengfu = true;
        this.remove_status("xz_genshen", true);
        this.send_room("<hio>守圃人·樗肩头的藤条忽然一齐扬起，根根绷直，朝着四面八方疾卷出去——「藤缚」！整个圃心的药畦都跟着簌簌发抖。</hio>");
        WORLD.XZ.buff(this, "xz_gengu", "根固", 999999, { fy_per: 30, gj_per: 20, ds_per: -10 }, "根固：被逼急了的老园丁把根又往下扎深了三尺");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_tengfu_st", name: "藤缚", duration: 6000, downside: true, no_diff: true, override: 2, desc: "手脚被藤条缠了好几道：闪避、普攻速度下降", prop: { ds_per: -20, gjsd_per: -15 }, start_msg: "$n手脚本已被几道湿冷的藤条缠住，一挣，藤条上的小刺便往肉里陷一分。" });
                WORLD.COMBAT.dot(it, this, { id: "xz_tengfu_dot", name: "藤刺", dmg: Math.round(this.gj * 0.35), count: 3, every: 3000, desc: "藤刺入肉，刺尖渗出一丝丝麻意", tick_msg: "<hir>$N手臂上的藤刺又紧了一圈，衣袖洇出几点暗红。</hir>" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.branch_n = (this.branch_n || 0) + 1;
    if (this.branch_n % 3 === 0) {
        target.send_room("<hir>守圃人·樗臂上的老枝忽地弹直，横着抽在$N身上，枝梢掠过处带起一片碎叶——「枝挞」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.28), this);
        WORLD.COMBAT.killCheck(this, target);
        this.hp = Math.min(this.max_hp, this.hp + Math.round(this.max_hp * 0.02));
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_zhita", "枝挞", 5000, { zj_per: -12 }, "枝挞：被老枝抽得架势不稳，招架-12%");
    }
};
this.set_drop(
    { obj: "res/xuanpu_guo", min: 4, max: 6, odds: 10000 },
    { obj: "eq/xuanpu/teng", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xuanpu/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xuanpu/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/xuanpu/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#jiejiang_duanlan_jian", min: 1, max: 1, odds: 500 },
    { obj: "book/book#yuding_xunxing_qi", min: 1, max: 1, odds: 500 },
    { obj: "book/book#buzhou_yutian_jue", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 4, max: 5, odds: 10000 },
    { obj: "st/xuanjing", min: 320, max: 420, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 2, odds: 800 }
);
