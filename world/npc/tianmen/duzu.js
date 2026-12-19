/* 渡卒 —— 天门渡小怪：还守着旧渡口班次的卒子，只会问一句「票呢」。 */
this.inherits(MONSTER);
this.set({
    name: "渡卒", gender: 1, score: 6,
    desc: "一个穿着旧朝渡口水军短褂的汉子，脸被河风吹得又黑又糙，腰间别着一块磨得发亮的木牌，牌上一个字也看不出来了。他站得笔直，眼睛却一直盯着你身后那条来路，像是还在等一个早该到了的人。你走近时他伸出手来，掌心朝上，嘴里含含糊糊地问了一句：「票呢。」"
});
WORLD.XZ.monster(this, 2030, "normal");
this.skill_map(["force", 2030], ["parry", 2000], ["club", 2000], ["zhenshan_gunfa", 2010, "club"], ["qingyuan_shouxin_jue", 2030, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_duzu_cha", name: "查票", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被渡卒的竹竿横在身前绊了一下：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>渡卒手中的竹竿往$N脚下一横，像是拦在渡口验票，拦得$N一步迈了个空。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/yudu_mu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianmen/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#qingyuan_shouxin_jue", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
