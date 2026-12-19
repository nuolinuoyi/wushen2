/* 玉阶守俑 —— 玉阙崩阶小怪：还记着当年班次的石俑。 */
this.inherits(MONSTER);
this.set({
    name: "玉阶守俑", gender: 1, score: 6,
    desc: "一具与真人等高的青石俑，身上还披着半幅早已朽成破絮的旧朝号衣。它握戟的手势很稳，石头的指节被岁月磨得发亮，脚下的石座上刻着一个小小的「卯」字——当年它便是站这个位子的。你从它身边走过时，那对石雕的眼珠极轻地转了一下。"
});
WORLD.XZ.monster(this, 1030, "normal");
this.skill_map(["force", 1030], ["parry", 1000], ["club", 1000], ["unarmed", 1030], ["zhenshan_gunfa", 1010, "club"], ["bengyue_zhang", 1030, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shouyong_zhen", name: "石重", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被守俑的戟杆砸中肩头：普攻速度下降" , prop: { gjsd_per: -12 } });
        target.send_room("<hiy>守俑的戟杆横拍在$N肩头，石头的分量压得$N手臂一沉。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/yuqi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/yujie/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#liuguang_yinxi_jue", min: 1, max: 1, odds: 140 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
