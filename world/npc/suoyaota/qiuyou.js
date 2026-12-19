/* 被囚妖王 —— 锁妖塔小怪：被塔锁住的一缕妖王残念。 */
this.inherits(MONSTER);
this.set({
    name: "被囚妖王", gender: 1, score: 8,
    desc: "一团从铁栅栏后漫出来的黑雾，雾里浮着半张狰狞的脸，额上生着三道骨棱。它被一条从塔顶垂下来的粗链穿过肩头，链子每晃一下，那张脸就要扭曲一次。它张了张嘴，没有声音，只有一串细碎的黑气从它口中飘出来，像是它说不出口的许多年。"
});
WORLD.XZ.monster(this, 720, "normal");
this.skill_map(["bite", 720], ["dodge", 680], ["force", 680], ["taotie_tuntian_shi", 720, "bite"], ["jiuyou_wuying_shen", 680, "dodge"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.3) {
        from.add_status({ id: "yao_qu", name: "妖气", duration: 6000, downside: true, no_diff: true, override: 2, desc: "妖气侵体：绝招施展暂受压制" });
        from.send_room("<hiz>一缕黑气自被囚妖王口中飘来，缠上了$N的经脉。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/zhenya_suolian", min: 1, max: 2, odds: 2800 },
    { obj: "eq/suoyaota/huan", min: 1, max: 1, odds: 480 },
    { obj: "book/book#taotie_tuntian_shi", min: 1, max: 1, odds: 160 },
    { obj: "st/xuanjing", min: 20, max: 40, odds: 4000 }
);
