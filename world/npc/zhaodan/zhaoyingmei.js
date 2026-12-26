/* 照影魅 —— 照胆台小怪：照影廊里从立镜中走出来的影子，学什么像什么，就是学不像那个人最后那一下转身。 */
this.inherits(MONSTER);
this.set({
    name: "照影魅", gender: 2, score: 7,
    desc: "廊子侧面的立镜里，浮出一个很薄的女子影子。她通身泛着镜面那种冷白的光，轮廓极清，边沿却微微发虚，像一幅画还没干透。她对着你看了片刻，身形便轻轻地动起来——抬手的角度、歪头的分寸，竟一分不差地学着你。学着学着，她忽然侧过脸，用你自己的嗓音轻轻说了一句什么；那声音落在廊子里，左右两面立镜一同应了一声，像有很多个你在同时开口。她笑了起来，笑意却没到眼里：「你看，我学得像不像？只差一点点——你还差一个转身。」",
});
WORLD.XZ.monster(this, 5380, "normal");
this.skill_map(["force", 5380], ["dodge", 5345], ["whip", 5345], ["taiqing_ningxi_jing", 5375, "force"], ["zoubi_linyuan_bu", 5365, "dodge"], ["zhaodan_suo", 5375, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_zhaoying_huo", name: "照混", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被她学着你的招式绕花了眼，闪避下降", prop: { ds_per: -14 } });
        target.send_room("<hiy>照影魅学着$N的步法一旋，两道一模一样的影子在镜廊里错开，$N一恍神，竟分不清哪一个才是自己，脚下顿时一乱。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/zhaodan_guang", min: 1, max: 2, odds: 2400 },
    { obj: "eq/zhaodan/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#zhaodan_suo", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);