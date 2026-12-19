/* 啄星鹤 —— 白露观星台小怪：夜里专啄坠落星子的白鹤。 */
this.inherits(MONSTER);
this.set({
    name: "啄星鹤", gender: 1, score: 8,
    desc: "一头通体雪白的巨鹤，翼展足有两丈，长喙却泛着铁器似的冷青，喙尖被磨得极亮。它落在残破的栏杆上，歪着头看你，眼珠黑得像两颗棋子。据说这鹤早年是司天监养来报时的，后来星子落得勤了，它便改了习性——天一擦黑就盘旋在观星顶上空，见着坠落的星点便扑下去啄，啄进嘴里，喉间便亮起一点微光。"
});
WORLD.XZ.monster(this, 1530, "normal");
this.skill_map(["force", 1530], ["dodge", 1500], ["talin_xunfeng_bu", 1500, "dodge"], ["xingyun_huanying_bu", 1530, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        WORLD.XZ.debuff(target, "xz_yunhe", "啄伤", 6000, { zj_per: -14, fy_per: -10 }, "被鹤喙啄中甲缝：招架、防御下降");
        target.send_room("<hiy>啄星鹤一喙啄在$N肩甲缝隙里，冷青的喙尖带出一缕血线，疼得$N半边膀子一沉。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xingsha", min: 1, max: 2, odds: 2800 },
    { obj: "eq/guanxing/huan", min: 1, max: 1, odds: 140 },
    { obj: "book/book#tingxue_xijian_jue", min: 1, max: 1, odds: 60 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 600 }
);
