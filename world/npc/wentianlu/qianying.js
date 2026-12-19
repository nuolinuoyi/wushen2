/* 登阶客残影 —— 问天古道小怪：半途而废的登阶人留下的一道执念。 */
this.inherits(MONSTER);
this.set({
    name: "登阶客残影", gender: 1, score: 7,
    desc: "石阶上立着一道半透明的人影，衣袂、发冠、兵刃都是几百年前的样子。它背对着你，一脚踏在上一级台阶，另一脚却停在原地，像卡在了某一个永远迈不上去的瞬间。感应到你，它的肩背僵了一僵，缓缓转过身来——那张脸看不清，却分明带着一种被人撞破了半途而废的恼意。"
});
WORLD.XZ.monster(this, 1870, "normal");
this.skill_map(["force", 1870], ["sword", 1830], ["dodge", 1830], ["zhoutian_xingyun_jian", 1870, "sword"], ["xingyun_huanying_bu", 1830, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        WORLD.XZ.mark(target, "xinghen", "星痕", 9, "星痕：每次被残剑掠中，气息被撕开一分");
        target.send_room("<hiz>登阶客残影一剑掠过，剑锋带起的细碎星芒沾在$N的衣襟上，久久不散。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/wentian_shi", min: 1, max: 2, odds: 2600 },
    { obj: "eq/wentian/xue", min: 1, max: 1, odds: 130 },
    { obj: "book/book#xingyun_huanying_bu", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
