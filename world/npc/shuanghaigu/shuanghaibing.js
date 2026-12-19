/* 霜骸兵 —— 霜骸古道小怪：镇北军的兵。 */
this.inherits(MONSTER);
this.set({
    name: "霜骸兵", gender: 1, score: 8,
    desc: "一具披着铁甲的骷髅，甲片间结满了白霜，头盔的护面早已锈落，露出半边冻裂的颌骨。它双手握着一柄冻在掌心的长刀，刀身凝着一层薄冰，每走一步，冰屑便簌簌地往下掉。它的胸腔里，一点幽蓝的冰光随着步伐明灭。"
});
WORLD.XZ.monster(this, 860, "normal");
this.skill_map(["bite", 860], ["parry", 820], ["unarmed", 860], ["hantian_zhang", 860, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "hanshang", "寒伤", 6000, { ds_per: -8 }, "寒气入骨：躲闪下降 8%");
        target.send_room("<hic>$N被霜骸兵的刀风扫过，皮肤上立刻结了一层白霜。</hic>", this);
    }
};
this.set_drop(
    { obj: "res/shuanggu", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 },
    { obj: "book/book#chiwu_fenxuejing", min: 1, max: 1, odds: 160 }
);
