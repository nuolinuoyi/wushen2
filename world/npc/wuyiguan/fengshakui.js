/* 风沙傀 —— 无衣关小怪：骨垒间被风沙掏空了的旧甲自己站了起来，甲里没人，只有一腔灌满的沙。 */
this.inherits(MONSTER);
this.set({
    name: "风沙傀", gender: 1, score: 7,
    desc: "一具没有主人的旧甲，歪歪斜斜立在骨垒之间，头盔里空空荡荡，却从盔缝里往外细细漏沙。沙漏到脚边，又不知被什么吸回甲里，来来回回，甲片便跟着一开一合，发出细碎的摩擦声。它没有脸，也没有眼睛，可你走过去时，那具空甲忽然齐刷刷地转了个向，正对着你，从肩甲缝里蓦地涌出一股夹着细沙的劲风，吹得人睁不开眼。风停处，甲已到了近前，一只空袖管抬起来，照着你的咽喉横着一挥。",
});
WORLD.XZ.monster(this, 5230, "normal");
this.skill_map(["force", 5230], ["dodge", 5195], ["unarmed", 5195], ["tongze_jue", 5225, "force"], ["xingcha_duhai_bu", 5215, "dodge"], ["nianhua_yixiao_zhang", 5225, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_fengsha_mi", name: "沙迷", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被甲缝里喷出的细沙迷了眼：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>风沙傀肩甲一开，一股夹沙的劲风直扑面门，$N下意识闭眼，眼前便只剩一片昏黄的沙雾，什么都看不真切。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuyi_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wuyiguan/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#tongpao_dao", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);