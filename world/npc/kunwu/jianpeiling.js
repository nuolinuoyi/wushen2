/* 剑胚灵 —— 昆吾山小怪：插在土里太久的剑胚有了灵，谁经过都要比一比谁更直。 */
this.inherits(MONSTER);
this.set({
    name: "剑胚灵", gender: 1, score: 8,
    desc: "一柄从土里自己拔出来的剑胚，比寻常剑器宽出一掌，没有柄，没有鞘，剑脊上的锤痕还带着锻造时的棱角。它悬在半空，剑尖朝人，剑身微微发颤，那是一柄剑在琢磨「直」这件事——插在土里的时候它歪了一点，从此便记在心里，见了谁都要横过去比一比。被它扫过的地方，草木齐齐断开，切口平得像用尺子量过。"
});
WORLD.XZ.monster(this, 3220, "normal");
this.skill_map(["force", 3220], ["sword", 3180], ["parry", 3180], ["caiyun_tingyu_jian", 3210, "sword"], ["kouguan_shouye_jue", 3200, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_jianpei_qi", name: "胚气", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被未开刃的剑胚扫中气脉：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>剑胚灵横着一扫，剑脊重重拍在$N肋下，未开的刃口却像比开了刃的更叫人发闷。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/kunwu_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/kunwu/yi", min: 1, max: 1, odds: 150 },
    { obj: "book/book#zhezhu_xianyu_biao", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
