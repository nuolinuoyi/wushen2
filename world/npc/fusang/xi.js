/* 扶桑主·曦 —— 扶桑首领：扶桑枝头第一缕日光凝成的人形，她不说「打」，只说「看你晒不晒得住」。 */
this.inherits(MONSTER);
this.set({
    name: "扶桑主·曦", gender: 2, score: 38,
    desc: "最高的那根枝桠上，坐着一个人形的光。她通体是极淡的金白色，五官轮廓从光里浮出来，眉目温和得近乎悲悯；每一回她抬一抬手，四下便亮一分，亮得连人的影子都被晒得缩进脚底。她并不起身，只是低头看你，声音不高，却像从很远的天边滚下来：「日头照得见你，也照得见你身上那些拖着不肯走的东西。晒不干，就留在这里陪我吧。」"
});
WORLD.XZ.monster(this, 3440, "boss");
this.skill_map(["force", 3440], ["sword", 3400], ["staff", 3400], ["taiqing_ningxi_jing", 3440, "force"], ["caiyun_tingyu_jian", 3440, "sword"], ["duanbo_dinglang_qiang", 3430, "staff"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_rihuo", "日灼", 999999, { gj_per: 20, bj_per: 15, fy_per: 15 }, "日灼：身如烈日，触之生烟");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.shiri && this.hp <= this.max_hp * 0.6) {
        this.shiri = true;
        this.remove_status("xz_rihuo", true);
        this.send_room("<hio>扶桑主·曦缓缓抬起双手，云海尽头那一线金光骤然一裂为十，十轮小日次第升上枝头，齐齐照住晞发顶——「十日并出」！</hio>");
        WORLD.XZ.buff(this, "xz_shiri", "十日并出", 999999, { gj_per: 30, bj_per: 35, gjsd_per: 25 }, "十日并出：十轮小日悬顶，光热倍增");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_riyan", name: "日炎", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被十轮小日照住，皮肤发烫，防御与闪避下降", prop: { fy_per: -15, ds_per: -15 }, start_msg: "$n只觉得四下亮得晃眼，皮肤被晒得针刺一样发疼。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.zhuo_n = (this.zhuo_n || 0) + 1;
    if (this.zhuo_n % 3 === 0) {
        target.send_room("<hir>扶桑主·曦指尖一弹，一线金光如长喙般直直啄向$N双目！</hir>", this);
        target.damage2(Math.round(this.gj * 1.25), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_zhuomu", "啄目", 5000, { mz_per: -25, ds_per: -15 }, "啄目：被那一线金光啄得眼前发白，命中、闪避俱降");
    }
};
this.set_drop(
    { obj: "res/fusang_zhi", min: 4, max: 6, odds: 10000 },
    { obj: "eq/fusang/zhi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/fusang/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/fusang/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/fusang/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#caiyun_tingyu_jian", min: 1, max: 1, odds: 900 },
    { obj: "book/book#zhaoye_fenguang_dao", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 3, max: 4, odds: 10000 },
    { obj: "st/xuanjing", min: 320, max: 400, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
