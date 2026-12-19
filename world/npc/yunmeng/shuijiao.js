/* 泽蛟 —— 云梦泽小怪：九百里泽国里养出来的东西，脊背露在水面上，像一截会动的浮木。 */
this.inherits(MONSTER);
this.set({
    name: "泽蛟", gender: 1, score: 8,
    desc: "一头小牛犊般粗的水蛇，通体铁青，颈侧生着一层叠一层的软鳍。它从滩涂里抬起头时，颈子底下那块浅色的皮会撑成一面半圆的褶，褶上湿淋淋地映着天光。它不吐信子，只把嘴张成直角，喉咙里含着一眼咕咕作响的水。"
});
WORLD.XZ.monster(this, 2215, "normal");
this.skill_map(["force", 2215], ["dodge", 2180], ["bite", 2180], ["huxiao_shihun", 2215, "bite"], ["huifeng_luoyan_bu", 2180, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.add_status({ id: "xz_jiao_po", name: "泽水", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被泽蛟一口浑水喷中：普攻速度下降", prop: { gjsd_per: -14 } });
        target.send_room("<hiy>泽蛟喉头一鼓，喷出一口带着苇叶碎末的浑水，正泼在$N身上，湿透的衣袍拖慢了手脚。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/mengze_lian", min: 1, max: 2, odds: 2400 },
    { obj: "eq/yunmeng/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#huifeng_luoyan_bu", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
