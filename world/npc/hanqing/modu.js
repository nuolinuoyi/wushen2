/* 墨蠹 —— 汗青小怪：墨池里吃墨长大的蠹虫，专挑没写完的字下口。 */
this.inherits(MONSTER);
this.set({
    name: "墨蠹", gender: 1, score: 6,
    desc: "一只足有人半人高的蠹虫伏在墨池边，通体乌黑发亮，背上有一节一节擦得锃亮的翅壳，壳缝里沁着一丝丝墨色。它的口器是两片极薄的弯钩，时时在墨池边探进探出，沾一下墨，又抬起来在石岸上轻轻一勾——石头上便多出一道淡淡的墨痕。它不爱吃新墨，专挑那些写到一半、墨色将干未干的旧字下口，咬过的字便缺了一笔，读起来就再不是原来的意思了。"
});
WORLD.XZ.monster(this, 4335, "normal");
this.skill_map(["force", 4335], ["bite", 4300], ["dodge", 4300], ["tunzi_shiyuan_jue", 4330, "bite"], ["zoubi_linyuan_bu", 4320, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_modu_wen", name: "墨污", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被墨勾了一笔，眼前发花：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>墨蠹口器一探，在$N衣襟上轻轻一勾，勾出一道墨痕；$N只觉眼前一花，那墨像是勾在了眼睛上。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/shanyu_jian", min: 1, max: 2, odds: 2400 },
    { obj: "eq/hanqing/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#chunqiu_bixiao_zhang", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
