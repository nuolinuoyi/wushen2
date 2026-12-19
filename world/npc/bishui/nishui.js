/* 溺魂 —— 碧水沉钟小怪：沉在湖底没被钟声送走的魂魄。 */
this.inherits(MONSTER);
this.set({
    name: "溺魂", gender: 1, score: 6,
    desc: "一团泡得发白的人形，宽大的旧式短打湿淋淋地贴在身上，每动一下便滴下一串水珠，可湖底本是没有水的。它的脸模糊在水汽里，只看得清一张微微张开的嘴，嘴里不断冒出一串极小的气泡——你凑近了才听清，那是在跟着什么节拍低低地数：一、二、三。"
});
WORLD.XZ.monster(this, 1330, "normal");
this.skill_map(["force", 1330], ["parry", 1300], ["whip", 1300], ["suoyue_qiankun_suo", 1320, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "xz_nishui", "寒意", 6000, { gjsd_per: -12 }, "湖底寒气侵体：普攻速度下降 12%");
        target.send_room("<hic>溺魂身上的水汽扑了$N一脸，那股凉意顺着领口往骨头缝里钻。</hic>", this);
    }
};
this.set_drop(
    { obj: "res/chenzhong_tong", min: 1, max: 1, odds: 2400 },
    { obj: "eq/bishui/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#suoyue_qiankun_suo", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
