/* 剑傀 —— 玉京剑冢小怪：守着断剑的傀儡。 */
this.inherits(MONSTER);
this.set({
    name: "剑傀", gender: 1, score: 8,
    desc: "一具用旧剑铸成的傀儡，浑身由废剑的断片拼成，缝隙里填着暗色的铁锈。它的双臂就是两柄阔剑，剑尖拖在地上，一路划出深深的沟痕。它行走时浑身的剑片互相摩擦，发出令人牙酸的声响。"
});
WORLD.XZ.monster(this, 570, "normal");
this.skill_map(["bite", 570], ["parry", 540], ["sword", 570], ["qingming_jianjue", 570, "sword"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        WORLD.XZ.debuff(target, "jiankui_po", "锉骨", 5000, { ds_per: -10 }, "被剑傀的剑片擦过膝骨：躲闪下降 10%");
        target.send_room("<hiy>$N的腿被剑傀的剑片划过，衣料裂开一道口子。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/canjian_hunjing", min: 1, max: 2, odds: 2600 },
    { obj: "eq/jianzhong/xue", min: 1, max: 1, odds: 480 },
    { obj: "book/book#qingming_jianjue", min: 1, max: 1, odds: 160 }
);
