/* 凿壁客 —— 万仞壁小怪：千尺栈上凿了半辈子石的人；他凿的栈道已通到云里，他却始终没舍得凿完最后一步。 */
this.inherits(MONSTER);
this.set({
    name: "凿壁客", gender: 1, score: 8,
    desc: "栈道拐角那个凹进去的歇脚处，坐着个赤膊的汉子，一身筋骨被石粉和山风吹得像岩层一样发硬，手背上交错着陈年凿伤的疤。他腿边立着一根长铁钎，钎头磨得极尖，钎身上缠着防滑的旧麻绳，绳缝里塞满石屑。他正拿一小块石头在壁面上试着凿，凿一下，停一停，凑近了听石壁里那点回响。听见脚步，他头也不回：「这面壁，我凿了三十年。再往上凿三步，就到顶了，可我停了。你知道为什么？」他站起来，把铁钎从地上拔起，扛在肩头：「因为凿到顶，就没得凿了。」话音未落，长钎一横，带起一壁石屑，直刺你胸口。",
});
WORLD.XZ.monster(this, 5780, "normal");
this.skill_map(["force", 5780], ["staff", 5745], ["club", 5745], ["parry", 5745], ["kouzhong_yangqi_pian", 5775, "force"], ["wanren_chuanyun_qiang", 5775, "staff"], ["wanren_kaishan_gun", 5770, "club"], ["zhaodan_jianxin_jing", 5760, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_zaobi_zhen", name: "震钎", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被长钎震得双臂发麻：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>凿壁客长钎往石地上一拄，一股震劲顺着地面传到$N脚底：「站稳，别掉下去。」$N被震得双臂发麻，眼前一花，出手便失了准。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wanren_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wanren/qiang", min: 1, max: 1, odds: 150 },
    { obj: "book/book#wanren_chuanyun_qiang", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);