/* 槎主·漂 —— 墟海首领：披蓑无船，在无岸洲上漂了不知多少年；他不拦人，只问一句「你的船呢」。 */
this.inherits(MONSTER);
this.set({
    name: "槎主·漂", gender: 1, score: 38,
    desc: "无岸洲心坐着一个披蓑衣的人，蓑衣上积着一层薄薄的灰，像搁久了的船篷。他怀里横着一根没有篙的竹竿，膝边放着一只空碗，碗底沉着几粒不肯化开的旧雪。听见脚步声，他先是不动，半晌才把脸从蓑衣的阴影里抬起来，眼里没有海，也没有你，只轻轻问了一句：「你的船呢？」他不等人答，便把竹竿在膝上一横，虚潮应声而动。"
});
WORLD.XZ.monster(this, 3140, "boss");
this.skill_map(["force", 3140], ["parry", 3100], ["staff", 3100], ["taiqing_ningxi_jing", 3140, "force"], ["duanbo_dinglang_qiang", 3140, "staff"], ["kouguan_shouye_jue", 3130, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_wuan", "无岸", 999999, { ds_per: 30, diff_sh_per: 20 }, "无岸：脚下无岸可依，身随意漂，躲闪+30%、减伤+20%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.chaomo && this.hp <= this.max_hp * 0.65) {
        this.chaomo = true;
        this.remove_status("xz_wuan", true);
        this.send_room("<hio>槎主·漂把竹竿往洲沿一点，洲外悬着的虚潮像是忽然想起来该落下来了，铺天盖地压回洲上——「潮没」！</hio>");
        WORLD.XZ.buff(this, "xz_chaomo", "潮没", 999999, { gj_per: 25, gjsd_per: 20, mz_per: 15 }, "潮没：虚潮没顶，摆渡人不再留手");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_chenzhou", name: "沉舟", duration: 6000, downside: true, no_diff: true, override: 2, desc: "潮水灌进袖口，手脚发沉：命中、普攻速度下降", prop: { mz_per: -25, gjsd_per: -20 }, start_msg: "$n只觉脚下的洲地在往下沉，低头一看，虚潮已经漫过了脚踝。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.pai_n = (this.pai_n || 0) + 1;
    if (this.pai_n % 3 === 0) {
        target.send_room("<hir>槎主·漂膝盖一动，横着的竹竿顺势拍在洲面上；这一拍没有声音，却有一道看不见的浪头从洲下翻上来，重重撞在$N胸口！</hir>", this);
        target.damage2(Math.round(this.gj * 1.25), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_paixian", "拍舷", 5000, { fy_per: -14, ds_per: -10 }, "拍舷：被那一浪拍得气血翻涌，防御、闪避俱降");
    }
};
this.set_drop(
    { obj: "res/xuchao_jing", min: 4, max: 6, odds: 10000 },
    { obj: "eq/xuhai/pai", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xuhai/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xuhai/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/xuhai/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#zoubi_linyuan_bu", min: 1, max: 1, odds: 900 },
    { obj: "book/book#kouguan_shouye_jue", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 3, max: 4, odds: 10000 },
    { obj: "st/xuanjing", min: 240, max: 320, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
