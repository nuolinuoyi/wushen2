/* 顽石僧 —— 忘言小怪：在石门前坐了一辈子的老僧，问什么都是一句「石头」，问多了，便真的像了石头。 */
this.inherits(MONSTER);
this.set({
    name: "顽石僧", gender: 1, score: 6,
    desc: "一个披旧僧衣的老僧，盘腿坐在石阶边，膝上搁着一块光滑的卵石，不知已摩挲了多少年，摸得石面比镜还亮。他半阖着眼，像睡非睡，有人从阶上过，他也不抬眼，只用指腹在卵石上轻轻一碾：「石头。」你若再问，他便把卵石递到你面前：「石头。」若是问得紧了，他就慢慢站起身来，将那一身枯坐的沉劲，一并朝你身上压下来。"
});
WORLD.XZ.monster(this, 4650, "normal");
this.skill_map(["force", 4650], ["parry", 4615], ["unarmed", 4615], ["taishang_buzheng_jing", 4645, "parry"], ["bengyue_zhang", 4640, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_wanshi_chen", name: "沉石", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被那一身枯坐的沉劲压住：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>顽石僧一肩压下来，那一压沉得像整块山石落了地，压得$N双肩一坠，护身劲气散了一半。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuzi_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wangyan/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#dangtou_banghe_gun", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
