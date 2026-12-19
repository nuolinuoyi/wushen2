/* 焰骸 —— 劫火废京小怪：只剩一把骨头还烧着火的旧京兵士。 */
this.inherits(MONSTER);
this.set({
    name: "焰骸", gender: 1, score: 7,
    desc: "一副被烧得焦黑的骸骨，甲片熔在了肋骨上，眼窝里还跳着两簇暗红的火苗。它一步一顿地走着，每走一步，脚边的灰烬便「滋」地亮一下。它手里攥着半截熔弯了的刀，刀身已经看不出形状，只剩一条暗红的光在灰里游。"
});
WORLD.XZ.monster(this, 1670, "normal");
this.skill_map(["force", 1670], ["blade", 1630], ["parry", 1630], ["duanyue_daofa", 1640, "blade"], ["chiwu_duanyue_zhenjie", 1670, "blade"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.send_room("<hir>焰骸眼窝里那两簇火猛地一亮，$N只觉袖口一热，竟被燎出一片焦黑！</hir>", this);
        target.damage2(Math.round(this.gj * 0.5), this);
        WORLD.COMBAT.killCheck(this, target);
    }
};
this.set_drop(
    { obj: "res/jiehuo_tan", min: 1, max: 2, odds: 2600 },
    { obj: "eq/huozhong/xue", min: 1, max: 1, odds: 130 },
    { obj: "book/book#liuying_zhuihun_qiang", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
