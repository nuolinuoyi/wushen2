/* 蚀骨沙 —— 玄都外城小怪：会吃骨头的沙。 */
this.inherits(MONSTER);
this.set({
    name: "蚀骨沙", gender: 1, score: 8,
    desc: "地上那堆灰白色的沙子不知何时立了起来，成了一个矮矮的旋风。沙粒在旋风里急速旋转，发出细碎而密集的沙沙声，凑近了听，像是无数颗牙在慢慢地磨。旋风底部压着一小截被磨得雪白的骨头，正被一粒一粒地啃短。"
});
WORLD.XZ.monster(this, 950, "normal");
this.skill_map(["bite", 950], ["parry", 900], ["blade", 950], ["xueyue_wuhen", 950, "blade"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.28) {
        WORLD.XZ.debuff(target, "shigu", "蚀骨", 6000, { fy_per: -14 }, "皮肉被沙粒磨去一层：防御下降 14%");
        target.send_room("<hiy>蚀骨沙扑在$N的护身衣甲上，沙粒灌进缝隙，磨得火星直冒。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xuhe", min: 1, max: 2, odds: 2600 },
    { obj: "eq/xuandu/xue", min: 1, max: 1, odds: 460 },
    { obj: "book/book#canyue_shixin_dao", min: 1, max: 1, odds: 140 }
);
