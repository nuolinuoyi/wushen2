/* 悬栈猿 —— 万仞壁小怪：千尺栈外沿攀着石壁的老猿，一身青毛被山风吹得打结，手里攥着凿壁人遗落的半截铁凿。 */
this.inherits(MONSTER);
this.set({
    name: "悬栈猿", gender: 1, score: 7,
    desc: "栈道外沿的绝壁下，一阵碎响由下而上，翻上来一只青毛老猿，前爪抠着石缝，后腿一蹬，轻飘飘落在栈沿上，离云雾只差半步，它却像站在平地上一样稳。老猿身形不高，肩背却极宽，一身青毛被山风吹成一绺一绺的结，手心里攥着半截不知从哪年凿壁人手里抢来的铁凿，凿尖被手掌的血与汗浸成了暗褐色。它蹲在栈沿看你，眼睛浑浊而凶，喉咙里滚出一声低低的呼噜，忽然把铁凿往石壁上一磕，「铛」的一声火星四溅，随即纵身扑来，动作老辣得像在绝壁上捞一只失足的山雀。",
});
WORLD.XZ.monster(this, 5680, "normal");
this.skill_map(["force", 5680], ["club", 5645], ["dodge", 5645], ["taiqing_ningxi_jing", 5675, "force"], ["wanren_kaishan_gun", 5675, "club"], ["wangji_oubu", 5665, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_xuanzhan_shao", name: "凿痕", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被铁凿在护身劲气上凿开一道口子：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>悬栈猿手里那半截铁凿在$N护身劲气上一划，「铛」的一声火星直溅：「凿开的，就该往里钻！」$N只觉护身劲气被凿开一线，凉风立时透进来。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wanren_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wanren/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#wanren_kaishan_gun", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);