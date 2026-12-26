/* 无衣主·袍 —— 无衣关首领：无衣心那架旧衣架前站着的人；身上那半件袍子缺的一只袖子，他一直在等有人替他穿回来。 */
this.inherits(MONSTER);
this.set({
    name: "无衣主·袍", gender: 1, score: 38,
    desc: "无衣心的石台上，旧衣架前立着一个高大的身影，身上披着那半件缺了一只袖子的旧袍。露出来的那半边肩背伤痕层叠，旧伤压着新伤，却挺得笔直，像一根扎在沙里的旗杆。他转过脸，眉眼间不见半分怨气，只有一种被风沙磨了太久的钝，钝得发沉。他抬手摸了摸空荡荡的那边袖子，声音很平：「当年守关的弟兄，一人从我袍子上撕去一块布裹伤，撕到最后，就只剩这半件。我穿着它守到今天，不为别的，只是想着——哪天有人穿着它回来，我认得出。」他把手放下，向你看过来：「你身上这件衣，是你自己的，还是谁给你的？答不上来，便过不去。」",
});
WORLD.XZ.monster(this, 5295, "boss");
this.skill_map(["force", 5295], ["parry", 5265], ["blade", 5265], ["dodge", 5265], ["staff", 5265], ["tongze_jue", 5290, "force"], ["tianxin_shoulu_jue", 5275, "parry"], ["tongpao_dao", 5290, "blade"], ["xingcha_duhai_bu", 5270, "dodge"], ["duanbo_dinglang_qiang", 5270, "staff"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_wuyi_fengsha", "风沙", 999999, { gj_per: 20, fy_per: 22 }, "风沙：关外风硬，攻+/防+");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.liejia && this.hp <= this.max_hp * 0.6) {
        this.liejia = true;
        this.remove_status("xz_wuyi_fengsha", true);
        this.send_room("<hio>无衣主·袍一把扯开胸前的粗布缝线，布片崩开，露出底下纵横的旧伤；他肩背一挺，那半件旧袍被风灌得鼓起，裂口处像又有陈年的血气亮了一亮——「裂甲」！</hio>");
        WORLD.XZ.buff(this, "xz_liejia", "裂甲", 999999, { gj_per: 28, bj_per: 24, gjsd_per: 18 }, "裂甲：旧伤尽裂，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_wuyi_popo", name: "破袍", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被裂甲余劲震得衣袍破碎，护身劲气跟着散乱：防御、减伤下降", prop: { fy_per: -18, diff_sh_per: -10 }, start_msg: "$n身上像被什么钝物重重擦过，护身那股气一散，风沙立时钻进骨缝里。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.pao_n = (this.pao_n || 0) + 1;
    if (this.pao_n % 3 === 0) {
        target.send_room("<hir>无衣主·袍空着的那边袖子忽然一甩，袖风卷着半关的风沙横扫而来，风声里夹着无数甲片相撞的细响——「破阵」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.32), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_pao_po", name: "破阵", duration: 5000, downside: true, no_diff: true, override: 2, desc: "被袖风破了护身架势：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
        }
    }
};
this.set_drop(
    { obj: "res/wuyi_sha", min: 4, max: 7, odds: 10000 },
    { obj: "eq/wuyiguan/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wuyiguan/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wuyiguan/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/wuyiguan/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#tongze_jue", min: 1, max: 1, odds: 900 },
    { obj: "book/book#tongpao_dao", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 300, max: 800, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);