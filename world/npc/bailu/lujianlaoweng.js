/* 芦间老翁 —— 白露汀小怪：芦丛深处的老翁，一辈子就守着这一汀的露，手里一根钓竿，钩是直的。 */
this.inherits(MONSTER);
this.set({
    name: "芦间老翁", gender: 1, score: 7,
    desc: "芦苇最深的地方坐着个白发老翁，膝上横着一根细长的钓竿，竿梢垂进水里，线上拴着一根笔直的针，没有弯钩，也不挂饵。水面上什么也没漂，他就那么钓着，眼睛半睁半闭，像睡着了，又像在看水面上自己的影子。老翁听见脚步，慢悠悠地把钓竿提起来，针尖上却挂着一颗将落未落的露珠：「汀上的东西，钓是钓不上来的，得等它自己落下来。」他把那颗露珠弹回水里，竿梢一横，直针已经挑了过来：「年轻人，也等一等。」",
});
WORLD.XZ.monster(this, 6385, "normal");
this.skill_map(["force", 6385], ["parry", 6360], ["staff", 6360], ["tianxin_shoulu_jue", 6370, "parry"], ["baoyi_wending_jing", 6380, "force"], ["bailu_chuanlin_qiang", 6375, "staff"], ["chenglu_jianxin_jing", 6370, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_laoweng_deng", name: "候", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被老翁那股慢劲带着，心浮气躁：命中、普攻速度下降", prop: { mz_per: -11, gjsd_per: -9 } });
        target.send_room("<hiy>芦间老翁竿梢一横，不紧不慢地挡在你身前；$N心里一急，出手反而乱了，招式使到一半自己先滞了一滞。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/bailu_zhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/bailu/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#chenglu_jianxin_jing", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
