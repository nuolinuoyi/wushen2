/* 断简客 —— 汗青小怪：怀揣半卷残简的过路人，逢人便问下半句，问不到就自己补，补着补着便动了手。 */
this.inherits(MONSTER);
this.set({
    name: "断简客", gender: 1, score: 7,
    desc: "一个青衫落拓的中年人，怀里抱着半卷竹简，简的断口参差不齐，像是被谁生生扯开的。他站在简廊里，对着一简读一句，眉头便皱一下，读到断处便停下来，从袖中摸出一支秃笔，蘸着唇边一点唾沫在简尾添字；添完了，退后半步端详，摇头，又把刚添的字划去，再添。如此反复，简上已被他涂得一团模糊。见你来了，他抬起眼，眼神亮得有些不合时宜：「来得正好！你替我看看，这一句断在这里，下面该是『不』，还是『未』？」"
});
WORLD.XZ.monster(this, 4365, "normal");
this.skill_map(["force", 4365], ["parry", 4330], ["blade", 4330], ["kouguan_shouye_jue", 4360, "parry"], ["zhaoye_fenguang_dao", 4360, "blade"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_duanjian_bi", name: "断句", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被他一支秃笔指点，招式处处落后半拍：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>断简客秃笔一抖，在$N招式将起未起处轻轻一点：「该断在此处！」$N这一招果然断在了半截，接不下去。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/shanyu_jian", min: 1, max: 2, odds: 2400 },
    { obj: "eq/hanqing/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#weibian_sanjue_suo", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
