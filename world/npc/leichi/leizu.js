/* 雷卒 —— 古雷池小怪：当年替人守雷劫的卒子，被劈了不知多少回，反倒劈出几分焦黑的脾气。 */
this.inherits(MONSTER);
this.set({
    name: "雷卒", gender: 1, score: 6,
    desc: "一个通体焦黑的甲士，甲片翻卷着，边缘还泛着暗红，像是刚从炉膛里夹出来。他的脸被雷火燎得看不清五官，只余一双眼睛亮得发白。他站在池边一动不动，偶尔有细小的电光顺着他甲缝爬过，嗤地一声灭了，他便眨一眨眼，像是在等下一道落下来。"
});
WORLD.XZ.monster(this, 2330, "normal");
this.skill_map(["force", 2330], ["parry", 2300], ["sword", 2300], ["qingming_jianlan", 2330, "sword"], ["qingyuan_shouxin_jue", 2330, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_leizu_ma", name: "雷麻", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被雷卒身上的残电窜了一下：普攻速度下降", prop: { gjsd_per: -13 } });
        target.send_room("<hiy>雷卒甲缝里窜出一线细电，顺着$N的兵刃爬上了手腕，麻得$N五指一松。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/leizhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/leichi/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#taiqing_ningxi_jing", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
