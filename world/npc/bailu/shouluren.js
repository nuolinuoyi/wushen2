/* 守露人 —— 白露汀小怪：芦渡口撑竹筏的汉子，天不亮就起来刮筏面上的露水，一滴也不肯洒。 */
this.inherits(MONSTER);
this.set({
    name: "守露人", gender: 1, score: 6,
    desc: "芦渡口的竹筏边蹲着个黑瘦汉子，赤着上身，脊背被水汽泡得发亮。他手里拿着一只巴掌大的铜匙，正把筏面上的露水一匙一匙舀进腰间的葫芦里，舀得极慢，每舀一匙，都要把匙沿在筏面上轻轻一顿，让最后半滴也滑进去。葫芦已经快满了，塞着木塞，塞子上钻了个小孔，孔里插着一根细芦管，管口还挂着水珠。听见脚步声，他把铜匙往筏上一搁，站起身：「这汀上的露，是给还肯早起的人留的。」他说着，把葫芦往腰间一别，竹竿已经横到了你面前。",
});
WORLD.XZ.monster(this, 6350, "normal");
this.skill_map(["force", 6350], ["staff", 6330], ["parry", 6330], ["baoyi_wending_jing", 6345, "force"], ["bailu_chuanlin_qiang", 6340, "staff"], ["tianxin_shoulu_jue", 6335, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shoulu_shi", name: "沾露", duration: 4500, downside: true, no_diff: true, override: 2, desc: "一身湿透，手脚发沉：防御、闪避下降", prop: { fy_per: -11, ds_per: -11 } });
        target.send_room("<hiy>守露人竹竿一挑，竿头沾着的露水甩了$N一身，衣裳立刻湿透贴在身上，凉得$N打了个寒噤。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/bailu_zhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/bailu/huan", min: 1, max: 1, odds: 110 },
    { obj: "book/book#bailu_chuanlin_qiang", min: 1, max: 1, odds: 20 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
