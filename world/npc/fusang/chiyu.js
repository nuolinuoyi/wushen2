/* 赤羽雏 —— 扶桑小怪：还没学会飞的小赤鸟，急了便用嘴啄人，一啄一道火星。 */
this.inherits(MONSTER);
this.set({
    name: "赤羽雏", gender: 1, score: 6,
    desc: "一头家鸡大小的小赤鸟，绒毛还没褪净，羽色却红得像刚出炉的铁。它不会飞，只能贴着黑沙一跳一跳地挪，每跳一步便在沙上留下一个冒烟的爪印。眼睛黑亮，被日头晒得半眯着，一有人走近便张开嘴，喉咙里漏出一声尖而亮的啼鸣，那声音落在耳朵里像被烫了一下。它扑腾着翅膀迎上来，尖喙上还挂着一点没咽下去的日光。"
});
WORLD.XZ.monster(this, 3330, "normal");
this.skill_map(["force", 3330], ["dodge", 3290], ["bite", 3290], ["huxiao_shihun", 3320, "bite"], ["zoubi_linyuan_bu", 3310, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_chiyu_zhuo", name: "啄羽", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被尖喙啄了一口，余火犹在：防御下降", prop: { fy_per: -10 } });
        target.send_room("<hiy>赤羽雏一嘴啄在$N手背上，喙尖那点没咽尽的日光在你皮肉上「嗤」地烫出一小点红。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/fusang_zhi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/fusang/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#caiyun_tingyu_jian", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
