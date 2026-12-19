/* 墟卫 —— 紫微墟小怪：按星位站的卫兵，死了太多年，连骨头都还守着那个方位。 */
this.inherits(MONSTER);
this.set({
    name: "墟卫", gender: 1, score: 6,
    desc: "一个披着旧甲的卫兵，甲片上的漆全掉光了，只余斑驳的铁色。他站得极正，脚跟并拢，手中长刀横在身前，刀尖微微朝上，指着一个固定的方向。最古怪的是他的脸：面甲下空空的，什么也没有，只有一小点星芒似的光悬在那里，一闪，一闪。"
});
WORLD.XZ.monster(this, 2640, "normal");
this.skill_map(["force", 2640], ["parry", 2600], ["blade", 2600], ["xueyue_wuhen", 2640, "blade"], ["buzhou_yutian_jue", 2640, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        WORLD.XZ.debuff(target, "xz_xuwei_ding", "定星", 5000, { ds_per: -13 }, "定星：被墟卫的刀势钉住了方位，挪不开步");
        target.send_room("<hiy>墟卫手中长刀一转，刀尖直指$N，$N只觉周身像被什么钉住了方位，脚下发沉。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/ziwei_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/ziwei/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#zhoutian_chanxing_suo", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
