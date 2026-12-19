/* 迷津客 —— 云梦泽小怪：在雾里走失了许多年的旅人，至今还以为前面那道城门是真的。 */
this.inherits(MONSTER);
this.set({
    name: "迷津客", gender: 1, score: 6,
    desc: "一个背着旧行囊的旅人，衣角下摆全是干了的泥点，鞋底磨得只剩一层布。他走路的样子很奇怪：明明朝着一个方向迈步，身子却总微微偏着，像是在追一样只在某个角度才看得见的东西。他的眼睛始终望着远处，嘴里低声念着一句你听不真切的问路话。"
});
WORLD.XZ.monster(this, 2180, "normal");
this.skill_map(["force", 2180], ["dodge", 2140], ["unarmed", 2140], ["youquan_shihun_zhua", 2180, "unarmed"], ["huifeng_luoyan_bu", 2140, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_mijin_wen", name: "问路", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被迷津客扯住衣角问路：命中下降", prop: { mz_per: -15 } });
        target.send_room("<hiy>迷津客一手扯住$N的衣袖，急切地指着雾里某个方向问：「那边是不是城？」这一问，问得$N心神一乱。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/mengze_lian", min: 1, max: 2, odds: 2400 },
    { obj: "eq/yunmeng/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#bengshi_liebei_gun", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
