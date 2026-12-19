/* 噬烛蛾 —— 长夜小怪：一生只扑一盏灯的飞蛾，灯灭了，它便去吃别的灯，也吃举灯的人。 */
this.inherits(MONSTER);
this.set({
    name: "噬烛蛾", gender: 1, score: 8,
    desc: "一只翼展近丈的灰白蛾子，翅膀上覆着一层细粉，每扑一下翅，那粉便纷纷扬扬落下来，落在暗处泛着极淡的冷光。它两只复眼是两点幽蓝的火，不飞时落在墙头，翅膀一开一合，像有人在极慢地眨着眼。它只扑有光的地方——灯、烛、兵刃上的一点反光，乃至人身上一点将熄未熄的生气。有人举着光走来，它便缓缓张开翅膀，迎着那光落下去。"
});
WORLD.XZ.monster(this, 4550, "normal");
this.skill_map(["force", 4550], ["bite", 4515], ["dodge", 4515], ["tunye_shideng_jue", 4550, "bite"], ["zoubi_linyuan_bu", 4540, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shizhu_fen", name: "蛾粉", duration: 4000, downside: true, no_diff: true, override: 2, desc: "翅粉迷了眼睛，眼前一片昏暗：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>噬烛蛾翅一扇，一片细粉扑面落下，$N只觉眼前一暗，那粉落在眼睫上，竟怎么眨都眨不干净。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/changye_zhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/changye/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#tunye_shideng_jue", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
