/* 试道碑·长夜碑 —— 道影·秉烛客（噬）。秉烛→烛尽：命中夺血自养；血残时烛火将尽，反而烧得更凶。 */
this.inherits(MONSTER);
this.set({
    name: "道影·秉烛客", gender: 0, score: 0,
    desc: "来人一身黑衣，走得极慢，手里那截短烛被夜风压得只剩豆大一点光。他每走一步，烛火就短一分，可他的脸色却比方才红润一分——像这世上有什么东西，正被他一口一口地吃进灯油里。"
});
WORLD.XZ.monster(this, 300, "normal");

this.init_trial = function (lv) {
    this.trial_id = "changye";
    this.trial_lv = lv = Math.max(1, lv || 300);
    this.score = 0;
    this.zhujin = false;
    WORLD.XZ.monster(this, lv, "normal", { hp_mul: 5.5, gj_mul: 1.08 });
    this.skills = {};
    this.skill_map(
        ["force", lv], ["parry", lv], ["dodge", lv], ["bite", lv],
        ["jiuyou_shihun_dian", lv, "bite"], ["langbei_shifa", lv, "bite"],
        ["liuguang_yinxi_jue", lv, "force"], ["jiuyou_wuying_shen", lv, "dodge"], ["kouguan_shouye_jue", lv, "parry"]
    );
    this.recount();
    WORLD.XZ.buff(this, "xz_sd_bingzhu", "秉烛", 999999, { gj_per: 8, hp_per: 15 }, "秉烛：以人身作灯芯——伤害 +8%、气血 +15%，每次命中吸走你三分五的血");
    this.hp = this.max_hp; this.mp = this.max_mp;
    this.send_room("<hir>烛光一晃，秉烛客已到了你三步之内，那截短烛的青焰正对着你的咽喉。</hir>");
};

/* 命中即吸血：秉烛 35%，烛尽 50% */
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0 || !(sh > 0)) return;
    if (this.hp <= 0) return;
    const heal = Math.round(sh * (this.zhujin ? 0.5 : 0.35));
    if (heal > 0) this.add_hp(heal);
};

/* 血残至 40% 以下：烛尽 */
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.zhujin && this.hp <= this.max_hp * 0.4) {
        this.zhujin = true;
        this.remove_status("xz_sd_bingzhu", true);
        this.send_room("<hio>秉烛客手里那截短烛忽然爆出一蓬青焰，蜡泪未落便已烧尽——他不躲了，反而朝你迎上来，喉咙里发出灯油将枯时那种咝咝的轻响。「烛尽了，夜还长。」</hio>");
        WORLD.XZ.buff(this, "xz_sd_zhujin", "烛尽", 999999, { gj_per: 22, gjsd_per: 25, bj_per: 15 }, "烛尽：灯芯将枯，烧得更凶——伤害 +22%、攻速 +25%、暴击 +15%，吸血升至五成");
    }
};

this.on_die = function (killer) {
    WORLD.SHIDAO && WORLD.SHIDAO.finish(this, killer);
};