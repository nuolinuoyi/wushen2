/* 撑舟翁 —— 长庚渡小怪：长庚舟上的哑老艄公，撑篙不撑船，撑的是水上那一线星路。 */
this.inherits(MONSTER);
this.set({
    name: "撑舟翁", gender: 1, score: 7,
    desc: "一个精瘦的小老头，背微微佝着，一张脸被河风吹得又黑又糙，眼睛却亮得像两颗刚捞上来的星子。他不说话，问什么只摇头，或是抬起手里那根竹篙往水面一点，让你自己看。竹篙很长，一头撑在船头，另一头落在水里，水面上便有一道细碎的银光顺着篙身往上爬，爬到他手背上便停住。有人想搭他的船，他也不拦，只是把竹篙横过来：篙头点一点，篙尾扫一扫，像在称你有没有资格坐到船尾那张低凳上去。",
});
WORLD.XZ.monster(this, 5075, "normal");
this.skill_map(["force", 5075], ["dodge", 5040], ["staff", 5040], ["taiqing_ningxi_jing", 5065, "force"], ["xingcha_duhai_bu", 5065, "dodge"], ["duanbo_dinglang_qiang", 5060, "staff"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_chengzhou_dian", name: "点篙", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被竹篙在膝弯点了一记，腿脚发沉：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>撑舟翁竹篙往$N膝弯轻轻一点，像撑船时避开一块暗礁，篙上的碎银光随之一沉：「站稳了，水急。」$N腿一沉，脚下一个踉跄。</hiyon>", this);
    }
};
this.set_drop(
    { obj: "res/changgeng_xing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/changgeng/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#xingcha_duhai_bu", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);