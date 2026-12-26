/* 白鸥傀 —— 忘机渚小怪：鸥盟滩上芦花与旧羽堆成的人形；它不抢食，只是谁走近了，它便抬起头来替群鸥挡一挡。 */
this.inherits(MONSTER);
this.set({
    name: "白鸥傀", gender: 1, score: 7,
    desc: "浅滩中央立着一个约莫人高的白影子，细看不是人，是千百片白芦花与旧鸥羽被水气粘在一起的形状，肩背处蓬松，腰身却收得极细。它没有五官，只在头部的位置留了三点暗色，像两只眼和一张尖尖的喙。它原本一动不动地守在群鸥外围，像个稻草人；你刚踏上滩面，那些散落在它身上的白羽忽然一齐竖了起来，芦花片片剥落，旋成一团白色的风，风里夹着无数细碎羽尖，呜地朝你罩了过来。",
});
WORLD.XZ.monster(this, 5530, "normal");
this.skill_map(["force", 5530], ["dodge", 5495], ["throwing", 5495], ["tongze_jue", 5525, "force"], ["wangji_oubu", 5520, "dodge"], ["liuxing_zhuiyue_zhen", 5525, "throwing"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_baiou_yu", name: "羽障", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被纷飞的白羽糊了满眼：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>白鸥傀身上白羽一蓬，漫天芦絮兜头罩下，$N眼前白茫茫一片，连人影都看不分明，出手便偏了准头。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wangji_yu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wangji/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#wangji_oubu", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);