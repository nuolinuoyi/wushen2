/* 采桑人 —— 空桑林小怪：腰间挂着竹剪，专捡最嫩的桑芽，剪口从不伤到旁边的丝。 */
this.inherits(MONSTER);
this.set({
    name: "采桑人", gender: 2, score: 6,
    desc: "空桑口边蹲着个中年妇人，头上包着青布巾，腰间挂着一把巴掌大的竹剪，剪刃磨得极薄，薄得能透出底下的青色。她不摘叶子——这林里没有叶子可摘——她剪的是桑枝上刚抽出来的一点嫩芽，剪一下，便用指腹托住剪口轻轻一抹，抹平了才放进臂弯的竹篮里。竹篮已经半满，篮底铺着一层青丝，芽尖埋在丝里，只露出一点点嫩色。她见你盯着看，也不恼，把竹剪在指尖转了个圈：「嫩芽摘了，树不疼；要是连丝一块儿扯，树是要哭的。」话说完，竹剪一翻，剪尖已经点到了你腕上。",
});
WORLD.XZ.monster(this, 6190, "normal");
this.skill_map(["force", 6190], ["unarmed", 6170], ["parry", 6170], ["baoyi_wending_jing", 6185, "force"], ["kongzhi_zhang", 6180, "unarmed"], ["tianxin_shoulu_jue", 6175, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_caisang_jian", name: "剪扣", duration: 4500, downside: true, no_diff: true, override: 2, desc: "腕上被竹剪扣了一下，气脉一滞：普攻速度下降", prop: { gjsd_per: -11 } });
        target.send_room("<hiy>采桑人竹剪一合，「咔」地扣在$N腕上，没见血，只留下两道白印；$N那只手忽然就慢了半拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/kongsang_si", min: 1, max: 2, odds: 2400 },
    { obj: "eq/kongsang/huan", min: 1, max: 1, odds: 110 },
    { obj: "book/book#kongzhi_zhang", min: 1, max: 1, odds: 20 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
