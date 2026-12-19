/* 阙主·无音 —— 钧天阙首领：守着无射大钟听了一千年旧谱的人，他说谱上错了一个音，找到了，才会起这一声。 */
this.inherits(MONSTER);
this.set({
    name: "阙主·无音", gender: 1, score: 38,
    desc: "大钟之下坐着一位穿玄色旧袍的人，膝上横着一张无弦的琴。他生得清瘦，眉目间没有威严，只有一种长年累月听同一样东西才会有的疲倦。他并不看你，抬手在无弦的琴面上虚虚一拨，头顶那口钟便迟了一拍才响，等他这一指落定，钟声才把余音慢慢铺开——仿佛整座钧天阙的钟，都要听他的指尖。良久，他才开口：「你听，这一声，比谱上慢了一息。慢在哪里，你猜。」"
});
WORLD.XZ.monster(this, 3590, "boss");
this.skill_map(["force", 3590], ["club", 3550], ["parry", 3550], ["kouzhong_yangqi_pian", 3590, "force"], ["daohai_fanjiang_gun", 3580, "club"], ["kouguan_shouye_jue", 3570, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_gongshang", "宫商", 999999, { gj_per: 20, fy_per: 20 }, "宫商：五音在身，攻守合律");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.xisheng && this.hp <= this.max_hp * 0.55) {
        this.xisheng = true;
        this.remove_status("xz_gongshang", true);
        this.send_room("<hio>阙主·无音忽然停了指，整座无声殿静得连心跳都不剩；紧接着，头顶九口编钟齐齐一响，响得又低又密，几乎要把人的魂魄压出窍去——「大音希声」！</hio>");
        WORLD.XZ.buff(this, "xz_xisheng", "大音希声", 999999, { gj_per: 30, gjsd_per: 30, bj_per: 20 }, "大音希声：钟声不再入耳，只入骨");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "seal_pfm", name: "封招", duration: 3000, no_diff: true, override: 2, downside: true, start_msg: "$n只觉耳中轰然一声，满殿钟声把神智压得一片空白，绝招竟一时提不起来！" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.lv_n = (this.lv_n || 0) + 1;
    if (this.lv_n % 3 === 0) {
        this.lv_n = 0;
        if (Math.random() < 0.5) {
            target.send_room("<hir>阙主·无音指尖一挑，一声清越的「角」音化作无形之槌，越过半空敲在$N肩井上！</hir>", this);
            target.damage2(Math.round(this.gj * 1.2), this);
            WORLD.COMBAT.killCheck(this, target);
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_jiaoyin", "角音", 5000, { fy_per: -15 }, "角音：属木应肝，护势被这一声敲得发虚，防御下降");
        } else {
            target.send_room("<hir>阙主·无音一指按落，一声沉闷的「徵」音如大槌擂鼓，重重撞在$N胸口！</hir>", this);
            target.damage2(Math.round(this.gj * 1.3), this);
            WORLD.COMBAT.killCheck(this, target);
            if (target.hp > 0) target.add_status({ id: "xz_zhiyin_busy", name: "徵音", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被这一声震得气机一乱，一时回转不过来。" });
        }
    }
};
this.set_drop(
    { obj: "res/wushe_tong", min: 4, max: 6, odds: 10000 },
    { obj: "eq/juntian/zhong", min: 1, max: 1, odds: 1600 },
    { obj: "eq/juntian/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/juntian/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/juntian/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#kouzhong_yangqi_pian", min: 1, max: 1, odds: 900 },
    { obj: "book/book#qianxing_yinchao_suo", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 4, max: 5, odds: 10000 },
    { obj: "st/xuanjing", min: 360, max: 440, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
