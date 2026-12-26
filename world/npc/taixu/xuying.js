/* 虚影 —— 太虚阙小怪：圆台边缘来去的一道虚白影子，没有模样，也没有声音，被打散了又聚起来。 */
this.inherits(MONSTER);
this.set({
    name: "虚影", gender: 1, score: 7,
    desc: "圆台边的虚白里浮出一道影子，没有五官，没有衣裳，只是一团比四周略深一些的白，仿佛是谁站在那儿，被人拿湿布擦过一遍，只留下一点没擦净的痕迹。它不动，也不响，你一走近，它便淡一分；你退开，它又淡回来。你若把兵刃递过去，刃尖穿进去时什么也碰不到，像穿过一阵凉风；等刃收回来，那道影子才不紧不慢地贴过来，贴着你的手臂慢慢渗，渗得皮肤发凉，凉得人心里一空——它不是在打你，是在借你身上一点实在的东西。",
});
WORLD.XZ.monster(this, 6945, "normal");
this.skill_map(["force", 6945], ["whip", 6925], ["bite", 6920], ["kongsang_yinsi_jing", 6940, "force"], ["wuhe_chansi_suo", 6935, "whip"], ["pengding_tunyuan_jue", 6925, "bite"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_xuying_xu", name: "虚附", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被虚影贴上来，身上轻了一截：防御、减伤下降", prop: { fy_per: -12, diff_sh_per: -8 } });
        target.send_room("<hiz>虚影贴上来，凉意从手臂一直渗进胸口；$N只觉浑身一轻，轻得护身劲气像被抽走了一层。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/taixu_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/taixu/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#taixu_baoyi_jing", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
