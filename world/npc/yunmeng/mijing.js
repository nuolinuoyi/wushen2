/* 蜃傀 —— 云梦泽小怪：雾里那座城漏下来的砖石和影子，拼成了这个东西。 */
this.inherits(MONSTER);
this.set({
    name: "蜃傀", gender: 1, score: 7,
    desc: "一个人形的傀儡，身子一半是湿泥，一半是影影绰绰的砖瓦飞檐，走起路来，肩头那截残缺的飞檐便跟着一颤一颤。它没有脸，脸的位置嵌着半扇雕花木窗，窗格后头幽深一片，偶尔有一点灯火似的东西闪过去。你一靠近，那半扇窗便缓缓朝你转了过来。"
});
WORLD.XZ.monster(this, 2230, "normal");
this.skill_map(["force", 2230], ["parry", 2200], ["sword", 2200], ["qingming_jianlan", 2230, "sword"], ["qingyuan_shouxin_jue", 2230, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        WORLD.XZ.debuff(target, "xz_mijing_huo", "幻火", 5000, { fy_per: -12 }, "幻火：窗后那点灯火映得人眼发花，护体一松");
        target.send_room("<hiy>蜃傀脸上那半扇木窗后的灯火忽然一亮，映在$N眼里，$N只觉浑身一软，护体的气散了散。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/mengze_lian", min: 1, max: 2, odds: 2800 },
    { obj: "eq/yunmeng/xue", min: 1, max: 1, odds: 180 },
    { obj: "eq/yunmeng/huan", min: 1, max: 1, odds: 180 },
    { obj: "book/book#bengshi_liebei_gun", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 280 }
);
