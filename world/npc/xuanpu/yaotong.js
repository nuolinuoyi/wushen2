/* 药童俑 —— 悬圃残苑小怪：当年替园主翻药泥的童儿，被老藤一同缠住，泥胎里竟长出了草根。 */
this.inherits(MONSTER);
this.set({
    name: "药童俑", gender: 1, score: 6,
    desc: "一个半人高的陶土童子，梳着两个圆髻，脸上还带着点稚气的笑。它怀里抱着一只缺了口的药锄，锄头朝上，像是刚翻完一畦土还没来得及放下。陶土的缝隙里钻出细细的草根与白须，随着它迈步一颤一颤；走近些，还能闻到它身上一股极淡的药香，像晒干的甘草被雨淋过。"
});
WORLD.XZ.monster(this, 2480, "normal");
this.skill_map(["force", 2480], ["parry", 2440], ["club", 2440], ["bengshi_liebei_gun", 2480, "club"], ["qingyuan_shouxin_jue", 2480, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_yaotong_yao", name: "药晕", duration: 4000, downside: true, no_diff: true, override: 2, desc: "药锄扬起的药末迷了眼：命中下降", prop: { mz_per: -15 } });
        target.send_room("<hiy>药童俑怀里那柄药锄一扬，锄头积着的干药末扑了$N一脸，辣得$N眼睛都睁不开。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xuanpu_guo", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xuanpu/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#jiejiang_duanlan_jian", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
