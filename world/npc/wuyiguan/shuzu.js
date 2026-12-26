/* 戍卒 —— 无衣关小怪：关楼下晒甲的老戍卒；甲晒了很多年，人也就晒成了关楼的一部分。 */
this.inherits(MONSTER);
this.set({
    name: "戍卒", gender: 1, score: 6,
    desc: "一个披着旧皮甲的戍卒，甲片缺了两块，缺处用粗麻布垫着，麻布被沙磨得起了毛。他蹲在关楼下的墙根，把一件晒得发烫的旧衣翻过来又翻过去，见你走近，也不起身，只抬手拍了拍身边的沙地，示意你坐。等你站定，他才慢慢站起来，顺手把那件旧衣往你肩上一搭：「外头风硬，披着。」话是软的，手却极快——旧衣还没落稳，他人已贴到你近前，手里那截磨得发亮的刀鞘先到了。",
});
WORLD.XZ.monster(this, 5190, "normal");
this.skill_map(["force", 5190], ["parry", 5155], ["blade", 5155], ["tongze_jue", 5185, "force"], ["tianxin_shoulu_jue", 5175, "parry"], ["tongpao_dao", 5185, "blade"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shuzu_pi", name: "披甲", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被旧甲片磕了一下，护身气一滞：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>戍卒把肩一沉，旧甲缺角处正磕在$N肘弯：「风大，站稳些。」那一磕不重，却正好磕在关节上，$N半边身子一麻。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuyi_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wuyiguan/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#tongze_jue", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);