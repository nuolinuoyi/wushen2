/* 藤精 —— 悬圃残苑小怪：一截老藤自己长出来的手脚，学东西很快，如今也会甩鞭子了。 */
this.inherits(MONSTER);
this.set({
    name: "藤精", gender: 1, score: 7,
    desc: "一团缠成半人高的青藤，粗的枝干盘作身骨，细的藤条垂作手脚，最顶尖上一朵合拢的花苞，凑合算是它的头。它走起来是一路的簌簌声，落脚时藤条探出来点一点地，又迅速缩回去。有几根最长的藤条在它身周慢慢地晃，晃得极有章法，像在等一个出手的时机。"
});
WORLD.XZ.monster(this, 2500, "normal");
this.skill_map(["force", 2500], ["whip", 2460], ["dodge", 2460], ["youquan_fuling_suo", 2500, "whip"], ["huifeng_luoyan_bu", 2460, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        WORLD.XZ.debuff(target, "xz_tengjing_chan", "藤缠", 5000, { ds_per: -14 }, "藤缠：脚踝被藤条绕了两圈，身法一滞");
        target.send_room("<hiy>藤精身周一根长藤贴着地面绕了过来，在$N踝上缠了两圈又收紧。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xuanpu_guo", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xuanpu/yi", min: 1, max: 1, odds: 150 },
    { obj: "eq/xuanpu/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#yuding_xunxing_qi", min: 1, max: 1, odds: 160 },
    { obj: "book/book#buzhou_yutian_jue", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
