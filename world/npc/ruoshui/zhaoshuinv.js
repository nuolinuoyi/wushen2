/* 照水妪 —— 弱水小怪：蹲在浮沫洲边看水影的老妇人，能一眼看出哪一道影子还没沉到底。 */
this.inherits(MONSTER);
this.set({
    name: "照水妪", gender: 2, score: 7,
    desc: "一个盘腿坐在浮沫上的老妇人，身下的沫子堆得比别处厚，竟真托住了她。她膝上放着一只空碗，碗里盛着半碗黑水，水面平静得像一块墨玉；每有浮沫漂到跟前，她就用指头沾一点水，在自己眉心点一下，看也不看，只盯着碗里的水面，嘴里细细地数：「还有三次……两次……」有人走近，她抬起眼，笑得很和气：「孩子，过来让我看看，你这一脸尘，洗到第几回了？」"
});
WORLD.XZ.monster(this, 3750, "normal");
this.skill_map(["force", 3750], ["parry", 3710], ["unarmed", 3710], ["buzhou_yutian_jue", 3740, "parry"], ["bengyue_zhang", 3730, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_zhaoshu_xi", name: "洗尘", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被黑水一泼，面上发凉：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>照水妪把碗里的黑水往$N脸上一泼，水珠落地不散，反在$N脚下汇成小小一洼，照着$N一阵发怔。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/ruoshui_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/ruoshui/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#daohai_fanjiang_gun", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
