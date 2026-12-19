/* 墨兽 —— 玄丘墨魇小怪：书架间爬出来的墨团。 */
this.inherits(MONSTER);
this.set({
    name: "墨兽", gender: 1, score: 12,
    desc: "一团长着四只短足的墨团，黑得能吸走周围的烛光。它趴在书架的横档上缓缓蠕动，周身的墨汁不时滴落，滴在书页上便迅速洇开，化作一片蠕动的黑。它的前端裂开一道缝，缝里探出半截由墨拧成的舌头，尝着空气里的气味。"
});
WORLD.XZ.monster(this, 660, "normal");
this.skill_map(["bite", 660], ["dodge", 620], ["parry", 660], ["wanjuan_shubi", 660, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "moran", "墨染", 7000, { mz_per: -10 }, "墨汁溅目：命中下降 10%");
        target.send_room("<hiy>$N的眼前溅了一片黑，视线一时模糊。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/mopo", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 },
    { obj: "book/book#wanjuan_shubi", min: 1, max: 1, odds: 160 }
);
