/* 问鼎客 —— 问鼎台小怪：问鼎坪上迟迟不息的人；他走到了台前，却始终没有迈出最后一步。 */
this.inherits(MONSTER);
this.set({
    name: "问鼎客", gender: 1, score: 8,
    desc: "问鼎坪的石栏上倚着个青衫客，衣料已被山风吹得发白，腰间挂着一只空酒囊，囊口垂着，一滴也不剩。他望着栏外翻涌的云海，眼神很静，静里透着一股说不出的倦。你走近，他侧过脸来，先笑了笑：「问我为什么不上去？我上去过。站到那尊大鼎前面，抬头一看，鼎里盛着一轮天光，亮得人睁不开眼。我忽然想起家里那盏灯，心里一软，就退下来了。」他把酒囊往栏上一搁，慢慢直起身：「这三十几年我就在这儿看着，看着一群又一群的人上去、退下来。你来都来了，我先替你试一试——你这一双脚，站不站得稳。」话音未落，人已欺近，掌风劈面。",
});
WORLD.XZ.monster(this, 5980, "normal");
this.skill_map(["force", 5980], ["sword", 5945], ["parry", 5945], ["dodge", 5945], ["baoyi_wending_jing", 5975, "force"], ["zhending_jian_jing", 5975, "sword"], ["tianxin_shoulu_jue", 5965, "parry"], ["wangji_oubu", 5960, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_wending_gu", name: "迟意", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被他那句「心里一软」扰了心绪：普攻速度与命中下降", prop: { gjsd_per: -10, mz_per: -10 } });
        target.send_room("<hiy>问鼎客剑势一缓，忽然低声说了句「你家里，也有盏灯吧」，那句话轻飘飘落在$N心上，$N出手竟不由自主地慢了一拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wending_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wending/shuo", min: 1, max: 1, odds: 150 },
    { obj: "book/book#wending_zhanchendao", min: 1, max: 1, odds: 20 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);