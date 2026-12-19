/* 灰傀 —— 劫火废京小怪：被天火定了型的人形灰烬。 */
this.inherits(MONSTER);
this.set({
    name: "灰傀", gender: 1, score: 6,
    desc: "一个由灰烬凝起来的人形，眉眼口鼻都是糊的，只要风一吹，肩头便簌簌往下掉灰。它保持着死前那一刻的姿势——有的抱着头，有的往门外伸着手，有的还攥着半截烧焦的扁担。可当你走近，那些灰竟一点点动起来，转过身，朝着你这边「看」了过来。"
});
WORLD.XZ.monster(this, 1640, "normal");
this.skill_map(["force", 1640], ["parry", 1600], ["unarmed", 1600], ["bengyue_zhang", 1610, "unarmed"], ["hantian_zhang", 1640, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "xz_huikui", "迷眼", 6000, { mz_per: -12, ds_per: -8 }, "被灰傀扬起的灰迷了眼：命中、躲闪下降");
        target.send_room("<hiy>灰傀半边肩膀被掌风扫散，扬起的灰扑了$N一脸，呛得$N连咳了好几声。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/jiehuo_tan", min: 1, max: 1, odds: 2400 },
    { obj: "eq/huozhong/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#liuying_zhuihun_qiang", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
