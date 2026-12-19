/* 溺魂 —— 湫水沉舟小怪：溺死者的怨气凝的影。 */
this.inherits(MONSTER);
this.set({
    name: "溺魂", gender: 1, score: 6,
    desc: "一个浑身湿透的影子，身上披着破蓑衣，蓑衣的草吸饱了水，每走一步都淌下一串水珠。它的脸藏在斗笠的阴影里，只看得见下巴上挂着的一缕缕水草。凑近了能听见它喉咙里咕噜咕噜地响，像是有半口水永远咽不下去。"
});
WORLD.XZ.monster(this, 120, "normal");
this.skill_map(["bite", 120], ["parry", 100], ["sword", 120], ["qingming_jianjue", 120, "sword"]);
this.on_attack_over = function (target, par, sh) {
    if (sh > 0 && target.hp > 0 && Math.random() < 0.22) {
        WORLD.XZ.mark(target, "nishui", "溺水", 5, "溺水印记：每层使气血恢复降低、受到的水属伤害提高");
        target.send_room("<hic>$N被溺魂喷了一口冰冷的河水，胸口像压了一块湿石头。</hic>", this);
    }
};
this.set_drop(
    { obj: "res/chenmu", min: 1, max: 1, odds: 2200 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 180 },
    { obj: "book/book#qingming_tuna", min: 1, max: 1, odds: 200 }
);
