/* 守圃白猿 —— 西苑荒圃小怪：偷了几十年药、通人性的老猿。 */
this.inherits(MONSTER);
this.set({
    name: "守圃白猿", gender: 1, score: 8,
    desc: "一头通体雪白的巨猿，肩背宽得能并排坐下两个孩子，怀里却紧抱着一只豁了口的小陶罐。它见了人不躲，只把陶罐往身后藏了藏，龇出两排被药汁染黄的牙，喉咙里滚出一串低沉的咕噜声，像在说：这园里的东西，都是我先闻着的。"
});
WORLD.XZ.monster(this, 1215, "normal");
this.skill_map(["force", 1215], ["unarmed", 1180], ["bengyue_zhang", 1200, "unarmed"], ["hantian_zhang", 1215, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        WORLD.XZ.debuff(target, "xz_baiyuan", "夺药", 6000, { gj_per: -10 }, "被白猿抢了先手，气机被搅乱：攻击下降 10%");
        target.send_room("<hiy>守圃白猿长臂一伸，抢在$N出招前头把陶罐里的药汁泼了过去，腥苦的药气糊了$N一脸。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/kuteng", min: 1, max: 2, odds: 2800 },
    { obj: "eq/xiyuan/huan", min: 1, max: 1, odds: 140 },
    { obj: "book/book#chunfeng_huayu_zhang", min: 1, max: 1, odds: 160 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 600 }
);
