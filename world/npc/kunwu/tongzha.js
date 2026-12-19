/* 铜渣童 —— 昆吾山小怪：从炉底筛出来的铜渣自己滚成了小人，学匠人的样子抡锤子。 */
this.inherits(MONSTER);
this.set({
    name: "铜渣童", gender: 1, score: 6,
    desc: "一个刚及人腰的小东西，浑身由大小不一的铜渣粘成，缝隙里还嵌着未熄的火星，走一步便有细碎的火屑从肩头掉下来。它拖着一柄比自己还高的短柄锤，锤头落在石阶上「铛铛」直响，每响一声，它就歪头听听，似乎很满意这个调子。它不会说话，只会抡着锤子一蹦一蹦地迎上来，像在欢迎新人来炉前上工。"
});
WORLD.XZ.monster(this, 3180, "normal");
this.skill_map(["force", 3180], ["club", 3140], ["parry", 3140], ["bengshi_liebei_gun", 3170, "club"], ["kouguan_shouye_jue", 3160, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_tongzha_tang", name: "烙伤", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被滚烫的铜渣锤头蹭了一下：防御下降", prop: { fy_per: -10 } });
        target.send_room("<hiy>铜渣童的锤头擦过$N肩头，火星溅在衣甲上，「嗤」地烫出一缕白烟。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/kunwu_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/kunwu/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#zhezhu_xianyu_biao", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
