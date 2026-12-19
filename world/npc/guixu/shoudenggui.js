/* 守灯鬼 —— 归墟小怪：替熄了的灯守灵的影子，谁想吹灭剩下的火，先得过它手里的灯杖。 */
this.inherits(MONSTER);
this.set({
    name: "守灯鬼", gender: 1, score: 7,
    desc: "一个佝偻的黑影，半边身子淡得几乎透明，另半边却凝实得像一整块黑铁。它拄着一根弯弯的灯杖，杖头挑着一盏早已熄灭的灯，灯罩里却还存着一点灰白的余烬。它巡行在一盏一盏旧灯之间，每过一盏熄掉的灯，就弯腰替灯下的人拂一拂灰，动作轻得不像个鬼;有人靠近亮着的灯，它兜帽下便亮起两点惨白的光，灯杖往地上一顿，发出闷雷似的一声。"
});
WORLD.XZ.monster(this, 3890, "normal");
this.skill_map(["force", 3890], ["club", 3850], ["parry", 3850], ["daohai_fanjiang_gun", 3880, "club"], ["kouguan_shouye_jue", 3870, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shoudeng_jin", name: "余烬", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被熄灭的余烬呛了一下：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>守灯鬼灯杖一挥，杖头那点灰白余烬扑了$N满头满脸，呛得$N眼前发花。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/guixu_ying", min: 1, max: 2, odds: 2400 },
    { obj: "eq/guixu/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#bahuang_kouque_shou", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
