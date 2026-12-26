/* 忘机主·鸥 —— 忘机渚首领：水湾青石上坐了不知多少年的人；他忘得太多，只剩一件事还没忘干净——当年为何要渡这条水。 */
this.inherits(MONSTER);
this.set({
    name: "忘机主·鸥", gender: 1, score: 38,
    desc: "水湾青石上坐着一个人，衣裳被水汽泡得又软又旧，一头长发散在肩后，发梢浸在水里，也不去拢。他低眼看着水面，水面也平平地映着他，一人一影，静得像一幅画。芦丛无风，群鸥敛翅，连你的脚步落下来，都像被这方水湾轻轻按住了。听见你站定，他也不回头，声音轻得几乎要化在水气里：「你走到这里，一定很累。这洲上什么都好，就是留不住人——来过的人，不是忘了来路，就是忘了要走。我坐了很多年，把自己忘得只剩下一句话：当年我渡这条水，是去寻一个人。」他慢慢抬起眼，目光落在你身上，先是一怔，随即那点子静被什么搅动了：「你这双眼……我好像认得。」手已按在青石上，缓缓撑起身来。",
});
WORLD.XZ.monster(this, 5590, "boss");
this.skill_map(["force", 5590], ["parry", 5560], ["unarmed", 5560], ["dodge", 5560], ["whip", 5560], ["taiqing_ningxi_jing", 5585, "force"], ["zhaodan_jianxin_jing", 5575, "parry"], ["wangji_wuxin_zhang", 5585, "unarmed"], ["wangji_oubu", 5580, "dodge"], ["tianxian_suo", 5575, "whip"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_wangji_wangji", "忘机", 999999, { ds_per: 22, diff_sh_per: 16, mz_per: 14 }, "忘机：心无挂碍，闪避+/减伤+/命中+");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.ousan && this.hp <= this.max_hp * 0.6) {
        this.ousan = true;
        this.remove_status("xz_wangji_wangji", true);
        this.send_room("<hio>忘机主·鸥仰头一声清啸，满湾白芦应声伏倒，成百上千只白鸥自芦丛中冲天而起，羽翼遮住半湾天光；鸥群在他身周盘旋，越转越快——「鸥散」！</hio>");
        WORLD.XZ.buff(this, "xz_ousan", "鸥散", 999999, { gj_per: 28, gjsd_per: 22, ds_per: 18 }, "鸥散：群鸥护身，攻+/速+/闪避+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_jingou", name: "惊鸥", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被冲天而起的鸥群惊得心神大乱：命中、闪避下降", prop: { mz_per: -16, ds_per: -14 }, start_msg: "$n被满湾骤起的鸥群兜头罩住，四下羽翅乱扑，$n心口一慌，连脚下都站不稳了。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.ou_n = (this.ou_n || 0) + 1;
    if (this.ou_n % 3 === 0) {
        target.send_room("<hir>忘机主·鸥足尖在青石上一点，人已贴着水面掠来，衣袖带起的水线贴着$N脚下一圈圈荡开，水汽里藏着的劲道却重得惊人——「掠水」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.32), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_ou_lve", name: "掠水", duration: 5000, downside: true, no_diff: true, override: 2, desc: "被那一掠带起的水劲绞得身形一散：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
        }
    }
};
this.set_drop(
    { obj: "res/wangji_yu", min: 4, max: 7, odds: 10000 },
    { obj: "eq/wangji/zhang", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wangji/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wangji/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/wangji/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#wangji_oubu", min: 1, max: 1, odds: 350 },
    { obj: "book/book#wangji_wuxin_zhang", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 300, max: 800, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);