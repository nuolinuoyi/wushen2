/* 守镜人 —— 照胆台小怪：镜门前执拭镜布的老者；他一天里要擦三遍镜子，却从不敢把布按到自己那半边的镜面上。 */
this.inherits(MONSTER);
this.set({
    name: "守镜人", gender: 1, score: 6,
    desc: "镜门前立着个穿赭色短褐的老者，手里攥着一块洗得发白的软布，正半弓着腰拭镜。他擦得极慢，从镜心往外一圈一圈地打转，擦到镜缘，才直起腰歇一歇，却总不肯靠近镜子正中那一块。见你走近，他也不问你从哪来，只把布往肩头一搭：「照镜的排后头，别急。镜子旧了，照得慢。」说罢，他手里那根挑布用的细竹竿忽然一转，竿头点地，竿尾已经横扫到你膝前，快得跟他方才擦镜时那副慢吞吞的样子判若两人。",
});
WORLD.XZ.monster(this, 5340, "normal");
this.skill_map(["force", 5340], ["parry", 5305], ["sword", 5305], ["taiwei_zuowang_jing", 5335, "force"], ["zhaodan_jianxin_jing", 5335, "parry"], ["caiyun_tingyu_jian", 5330, "sword"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shoujing_zhao", name: "回照", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被一点镜光反照到眼睛，一时看不真切：命中下降", prop: { mz_per: -12 } });
        target.send_room("<hiy>守镜人竹竿头一点，竹尖在$N眼前虚虚一引，像把镜门里的一点冷光挑到了$N眼皮底下：「看，这就是你。」$N眼前白了一瞬，出手便失了准。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/zhaodan_guang", min: 1, max: 2, odds: 2400 },
    { obj: "eq/zhaodan/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#zhaodan_jianxin_jing", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);