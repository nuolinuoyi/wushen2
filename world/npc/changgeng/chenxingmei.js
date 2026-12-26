/* 沉星魅 —— 长庚渡小怪：沉星滩上从水底浮上来的魅影，一身湿透的星光，专爱捡人不肯带走的旧事。 */
this.inherits(MONSTER);
this.set({
    name: "沉星魅", gender: 2, score: 7,
    desc: "滩心陨石旁，水面上浮起一道似人非人的影子。她通身裹着一层湿漉漉的星屑，走一步便有细碎的星点从裙角滴落，滴进沙里也不灭，反而往四周漫开一圈极淡的冷光。她的脸看不太真切，只有一双眼睛亮得出奇，亮得让你想起某个很久没想起来的人。她弯下腰，掌心向上从沙里捧起一颗星屑，捧到你面前，声音像隔着水：「这是你落下的。你忘了，我替你收着。」你若伸手去接，那星屑会忽然一暗，她的眼睛却更亮了。",
});
WORLD.XZ.monster(this, 5100, "normal");
this.skill_map(["force", 5100], ["dodge", 5065], ["whip", 5065], ["taiqing_ningxi_jing", 5090, "force"], ["xingcha_duhai_bu", 5085, "dodge"], ["tianxian_suo", 5090, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_chenxing_shi", name: "失神", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被她眼里那一点旧光勾住了心神：命中与闪避下降", prop: { mz_per: -10, ds_per: -10 } });
        target.send_room("<hiy>沉星魅把捧着星屑的手往$N眉心前一送，那颗星子一暗，$N心口忽然空了一瞬，像想起了一件早该忘掉的事，出手便乱了。</hiyon>", this);
    }
};
this.set_drop(
    { obj: "res/changgeng_xing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/changgeng/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#changgeng_zhui", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);