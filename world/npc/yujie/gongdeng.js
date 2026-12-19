/* 宫灯魅 —— 玉阙崩阶小怪：长明宫灯里熄不掉的那一点火。 */
this.inherits(MONSTER);
this.set({
    name: "宫灯魅", gender: 1, score: 7,
    desc: "一盏悬在半空的六角宫灯，纸罩早已发黄，灯里烧着青白色的火。它没有脚，也没有手，只是悠悠地飘着，灯影在廊柱上晃出一个瘦长的人形；你盯着那影子看久了，会发觉它正提着灯朝你走过来。"
});
WORLD.XZ.monster(this, 1040, "normal");
this.skill_map(["force", 1040], ["dodge", 1020], ["taiwei_qingxin", 1040, "force"], ["youying_bu", 1020, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "xz_gongdeng", "灯影摇", 5000, { mz_per: -12 }, "被宫灯的青光晃了眼：命中下降 12%");
        target.send_room("<hic>宫灯晃了一晃，青白的光在$N眼前拖出一道长长的尾巴。</hic>", this);
    }
};
this.set_drop(
    { obj: "res/yuqi", min: 1, max: 1, odds: 2600 },
    { obj: "eq/yujie/xue", min: 1, max: 1, odds: 120 },
    { obj: "book/book#talin_xunfeng_bu", min: 1, max: 1, odds: 140 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
