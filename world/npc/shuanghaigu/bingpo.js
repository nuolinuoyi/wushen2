/* 冰魄 —— 霜骸古道小怪：冻死者的魂魄。 */
this.inherits(MONSTER);
this.set({
    name: "冰魄", gender: 1, score: 8,
    desc: "一团悬在半空的蓝白色光球，光球的芯子里冻着一小截人形，眉目依稀可辨，双手还保持着生前抱膝的姿势。它不声不响地飘着，飘过的地方，空气里留下一条细长的白雾。"
});
WORLD.XZ.monster(this, 870, "normal");
this.skill_map(["bite", 870], ["dodge", 840], ["unarmed", 870], ["hantian_zhang", 870, "unarmed"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && from && from.hp > 0 && Math.random() < 0.3) {
        from.add_status({ id: "bing_feng", name: "冰封", duration: 2500, is_busy: true, downside: true, no_diff: true, desc: "被冰魄的寒气冻僵，一时动弹不得" });
        from.send_room("<hic>冰魄触到你的一瞬化开，刺骨的寒气顺着经脉直往上窜，$N浑身僵住！</hic>", this);
    }
};
this.set_drop(
    { obj: "res/shuanggu", min: 1, max: 2, odds: 2600 },
    { obj: "eq/shuanghaigu/xue", min: 1, max: 1, odds: 480 },
    { obj: "book/book#hantian_zhang", min: 1, max: 1, odds: 160 }
);
