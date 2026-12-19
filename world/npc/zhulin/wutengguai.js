/* 雾藤怪 —— 雾吞竹林小怪：会缠人的藤。 */
this.inherits(MONSTER);
this.set({
    name: "雾藤怪", gender: 1, score: 10,
    desc: "一截从雾里探出来的老藤，粗如儿臂，藤身上一节一节地鼓着，像是埋在皮下的一串骨节。藤头分叉成数条细须，在空中缓缓地探着，碰到活物便一圈圈缠上去。"
});
WORLD.XZ.monster(this, 50, "normal");
this.skill_map(["bite", 50], ["dodge", 35], ["sword", 50], ["qingming_jianjue", 50, "sword"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.2) {
        WORLD.XZ.mark(from, "teng_chan", "藤缠", 3, "被雾藤缠住：每层降低躲闪", { ds_per: -3 });
        from.send_room("<hiy>$N被雾藤反手缠上了脚踝，动作滞了一滞。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/qingzhu_xin", min: 1, max: 2, odds: 2600 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 200 },
    { obj: "book/book#kaibei_zhang", min: 1, max: 1, odds: 250 }
);
