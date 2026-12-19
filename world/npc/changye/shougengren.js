/* 守更人 —— 长夜小怪：在更鼓楼下守了不知多少夜的老更夫，梆子敲到第三更，便再也不肯往下敲。 */
this.inherits(MONSTER);
this.set({
    name: "守更人", gender: 1, score: 6,
    desc: "一个披着旧棉袄的老更夫，背驼得厉害，腰间挂着一只磨得发亮的竹梆，手里提一盏纸灯，灯罩上糊了三层补丁。他每隔一阵便仰头看看更鼓的方向，抬手在竹梆上敲一下，顿了顿，再敲一下，敲到第三下便停住，等着夜色应声，可夜从不吭声。有人走近，他把纸灯往身侧挪了挪，露出一张被夜气熏得发青的脸：「还没到五更呢。你急什么？」"
});
WORLD.XZ.monster(this, 4485, "normal");
this.skill_map(["force", 4485], ["club", 4450], ["dodge", 4450], ["bengshi_liebei_gun", 4475, "club"], ["zoubi_linyuan_bu", 4470, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_geng_mei", name: "更误", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被梆子声一震，心口发闷：命中和速度下降", prop: { mz_per: -12, gjsd_per: -8 } });
        target.send_room("<hiy>守更人竹梆在$N耳边重重一敲：「三更了！」那一声闷响震得$N心口一跳，出招的节奏跟着乱了半拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/changye_zhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/changye/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#tunye_shideng_jue", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
