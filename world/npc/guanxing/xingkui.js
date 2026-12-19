/* 星傀 —— 白露观星台小怪：以星砂为核、机关为骨的观星傀儡。 */
this.inherits(MONSTER);
this.set({
    name: "星傀", gender: 1, score: 7,
    desc: "一具等身高的木甲傀儡，关节处嵌着铜丸，胸口开着一个拳头大的圆洞，洞里悬着一粒缓缓自转的星砂。它身上缠着已经朽断的丝线，丝线另一头垂在地上——提线的人早就不在了，它却还在按着断掉一半的旧指令出招，一招一式，分毫不乱。"
});
WORLD.XZ.monster(this, 1505, "normal");
this.skill_map(["force", 1505], ["parry", 1470], ["throwing", 1470], ["liuxing_zhuiyue_zhen", 1490, "throwing"], ["wanxiang_xingluo_qi", 1505, "throwing"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        target.add_status({ id: "xz_xingkui", name: "定身", duration: 1800, is_busy: true, downside: true, no_diff: true, override: 2, start_msg: "$n胸口圆洞里的星砂骤然一亮，$n的四肢像被几根看不见的丝线齐齐扯住。" });
    }
};
this.set_drop(
    { obj: "res/xingsha", min: 1, max: 2, odds: 2600 },
    { obj: "eq/guanxing/xue", min: 1, max: 1, odds: 130 },
    { obj: "book/book#wanxiang_xingluo_qi", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
