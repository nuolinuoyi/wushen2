/* 雪魈 —— 霜骸古道小怪：雪原上的独脚山魈。 */
this.inherits(MONSTER);
this.set({
    name: "雪魈", gender: 1, score: 8,
    desc: "一头一人多高的雪白巨兽，浑身覆着半尺长的白毛，只生一条粗壮的后腿，脸却像一张皱巴巴的老人脸。它蹲在雪堆里一动不动时，和积雪融成一色，直到它咧嘴露出一口暗黄的牙，你才发现它就蹲在你三步之外。"
});
WORLD.XZ.monster(this, 880, "normal");
this.skill_map(["bite", 880], ["dodge", 850], ["unarmed", 880], ["hantian_zhang", 880, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        WORLD.XZ.debuff(target, "xue_mang", "雪盲", 6000, { mz_per: -12 }, "白毛晃眼：命中下降 12%");
        target.send_room("<hiy>雪魈一抖长毛，漫天碎雪扑了$N一脸。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/shuanggu", min: 1, max: 2, odds: 2600 },
    { obj: "eq/shuanghaigu/yi", min: 1, max: 1, odds: 480 },
    { obj: "book/book#chiwu_bumieshen", min: 1, max: 1, odds: 160 }
);
