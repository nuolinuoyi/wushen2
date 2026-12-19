/* 读经魇 —— 忘言小怪：经卷里钻出来的旧魇，专门在别人读经时凑到耳边，替他念下半句。 */
this.inherits(MONSTER);
this.set({
    name: "读经魇", gender: 1, score: 7,
    desc: "一团从经卷里渗出来的影子，没有脸，只有一张总是在动的嘴，嘴边飘着一缕一缕的墨气。它伏在读经人身后的影子里，把人家的经文一句一句接下去念，念的却总不是原来的句子——十个字里换了三个，这三个字落在人心里，便像一粒石子投进了井。读到兴处，它那张嘴便凑到活人的耳边，压得极低，极近，气声湿冷：「你心里那句，是不是这么说的？」"
});
WORLD.XZ.monster(this, 4700, "normal");
this.skill_map(["force", 4700], ["parry", 4665], ["unarmed", 4665], ["taishang_buzheng_jing", 4690, "parry"], ["nianhua_yixiao_zhang", 4700, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_dujing_huo", name: "妄念", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被他那句歪经搅得心神不宁：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>读经魇凑到$N耳边低声念了一句什么，$N听在耳里，心里忽然乱了一乱，手上招式也跟着偏了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuzi_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wangyan/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#dangtou_banghe_gun", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
