/* 守枝翁 —— 扶桑小怪：住在树身裂口里的老人，日日替扶桑扫落灰，扫了几百年，扫帚早成了他手臂的一部分。 */
this.inherits(MONSTER);
this.set({
    name: "守枝翁", gender: 1, score: 7,
    desc: "一个穿灰布短褐的老人，从扶桑树身的裂口里慢慢踱出来，手里握着一把用烧焦的枝条扎成的长帚。他腰背挺得很直，脸上没有多少皱纹，只是一双眼睛被日头照得极亮，像是也泛着光。他扫的其实不是灰，是扶桑烧落下来的一点一点余烬，帚过处，那些余烬便被轻轻扫成一条一条细长的红痕，露出底下暗金的木质。老人抬眼看了看你：「日头就快出来了，你站得太近，会灼伤的。」"
});
WORLD.XZ.monster(this, 3410, "normal");
this.skill_map(["force", 3410], ["parry", 3370], ["staff", 3370], ["kouguan_shouye_jue", 3400, "parry"], ["duanbo_dinglang_qiang", 3390, "staff"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shouzhi_sao", name: "扫枝", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被长帚扫中脚下，身法迟滞：普攻速度、闪避下降", prop: { gjsd_per: -10, ds_per: -10 } });
        target.send_room("<hiy>守枝翁长帚反手一扫，帚尾带着火星从$N小腿肚上拂过，衣角「哧」地焦了一片。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/fusang_zhi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/fusang/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#zhaoye_fenguang_dao", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
