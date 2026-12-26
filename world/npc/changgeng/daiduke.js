/* 待渡客 —— 长庚渡小怪：等了太久渡船的客人，等得自己成了渡口的一部分，谁也说不清他是在等船，还是在拦人。 */
this.inherits(MONSTER);
this.set({
    name: "待渡客", gender: 1, score: 8,
    desc: "一个穿旧长衫的中年人，衣摆被水气浸得发硬，手里攥着一方早已过期发脆的船牌，牌上的字褪得只剩下半个。他在滩头一块平石上坐着，身边放着一只绑得很紧的旧箱，箱角磨得发亮，看得出被提着走了很远很远的路。你从他身旁过，他忽然开口：「你也是坐这条船的？往前别去了。我在这儿等了三十几年，船来了，我上去过一回，坐到一半回头看，岸没了，我再不敢往前坐。」他站起身来，把那只旧箱往你身前一横：「你要去，先过我这一关——让我看看，你比三十年前的我强在哪。」",
});
WORLD.XZ.monster(this, 5140, "normal");
this.skill_map(["force", 5140], ["dodge", 5105], ["unarmed", 5105], ["taiqing_ningxi_jing", 5130, "force"], ["xingcha_duhai_bu", 5125, "dodge"], ["nianhua_yixiao_zhang", 5130, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_daidu_zu", name: "拦渡", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被旧箱角磕在肋下，气息一滞：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>待渡客把那只旧箱角一横，正磕在$N肋下：「我说过，先过我这一关。」箱里不知装了什么，沉得厉害，$N被磕得一口气堵在胸口。</hiyon>", this);
    }
};
this.set_drop(
    { obj: "res/changgeng_xing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/changgeng/zhen", min: 1, max: 1, odds: 150 },
    { obj: "book/book#xingcha_duhai_bu", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);