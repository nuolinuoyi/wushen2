/* 噬魂妖 —— 幽泉血莲池小怪：专吃魂念的软体妖物。 */
this.inherits(MONSTER);
this.set({
    name: "噬魂妖", gender: 1, score: 8,
    desc: "一团半透明的、果冻似的软体，浮在栈道上方的空气里，缓缓地一张一缩。它的体内隐约可见许多细碎的白点，像是一群被它吞进去的萤火，仍在微弱地挣扎。凑得近了，耳边会响起一片模糊的低语，全是陌生的名字。"
});
WORLD.XZ.monster(this, 770, "normal");
this.skill_map(["bite", 770], ["dodge", 740], ["unarmed", 770], ["youquan_shihun_zhua", 770, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && Math.random() < 0.3) {
        target.add_status({ id: "silence", name: "噤声", duration: 5000, downside: true, no_diff: true, override: 2, desc: "魂念被噬：一时无法凝聚内力施展绝招" });
        if (target.mp > 0) target.add_mp(-Math.round(target.max_mp * 0.08));
        target.send_room("<hig>噬魂妖贴上身来，$N只觉太阳穴一凉，脑中一片空白。</hig>", this);
    }
};
this.set_drop(
    { obj: "res/xuelian_zi", min: 1, max: 2, odds: 2600 },
    { obj: "eq/xuelian/xue", min: 1, max: 1, odds: 480 },
    { obj: "book/book#jiuyou_shihun_dian", min: 1, max: 1, odds: 160 }
);
