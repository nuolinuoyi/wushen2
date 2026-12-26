/* 拾星童 —— 长庚渡小怪：星渡口提篮拾星的孩子，篮里的星子拾了一茬又落一茬，永远拾不满。 */
this.inherits(MONSTER);
this.set({
    name: "拾星童", gender: 1, score: 6,
    desc: "一个七八岁光景的孩子，赤足踩在发亮的青苔上，脚底却不沾一点湿。他提着一只编得很密的旧竹篮，篮里已经垫了薄薄一层星屑，走两步，便弯下腰从石缝里拈起一颗，对着光看一看，再轻轻放回篮里。你走近，他也不抬头，只是把小手里的星屑往你面前一递：「你也是来等渡船的？先帮我看看，这一颗亮不亮。」话没说完，他忽然把手一翻，那几颗星屑便像撒豆子一样朝你面门撒来，颗颗都带着夜里的寒气。",
});
WORLD.XZ.monster(this, 5040, "normal");
this.skill_map(["force", 5040], ["dodge", 5005], ["throwing", 5005], ["taiqing_ningxi_jing", 5035, "force"], ["zoubi_linyuan_bu", 5020, "dodge"], ["changgeng_zhui", 5035, "throwing"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shixing_zhong", name: "星迷", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被星屑撒了一脸，眼前全是碎光：命中下降", prop: { mz_per: -12 } });
        target.send_room("<hiy>拾星童手腕一翻，几颗星屑在$N眼前炸开，碎光丝丝缕缕地乱窜：「看，都说了要仔细些。」$N被晃得眼花，出手顿时失了准头。</hiyon>", this);
    }
};
this.set_drop(
    { obj: "res/changgeng_xing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/changgeng/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#changgeng_zhui", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);