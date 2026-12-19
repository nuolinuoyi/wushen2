/* 采药药人 —— 西苑荒圃小怪：吃错了药的旧朝药童。 */
this.inherits(MONSTER);
this.set({
    name: "采药药人", gender: 1, score: 6,
    desc: "一个背竹篓的瘦小人形，腰上系着早已褪色的药童牌子。他的皮肤透着一层不正常的青碧色，七窍里生出一丛丛细嫩的药苗，每走一步，叶片便随呼吸轻轻翕动。竹篓里空空的，只有几根烂掉的草根，他却仍弯着腰，一路走一路在石缝里抠着什么。"
});
WORLD.XZ.monster(this, 1180, "normal");
this.skill_map(["force", 1180], ["unarmed", 1150], ["taiwei_qingxin", 1180, "force"], ["chunfeng_huayu_zhang", 1180, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "xz_yaoren", "药毒", 6000, { fy_per: -8, ds_per: -6 }, "药童身上抖落的药粉沾上了肌肤：防御、躲闪略降");
        target.send_room("<hig>采药药人一抖竹篓，几粒暗青的药粉簌簌落在$N手背上，登时起了一层细小的红疹。</hig>", this);
    }
};
this.set_drop(
    { obj: "res/kuteng", min: 1, max: 1, odds: 2400 },
    { obj: "eq/xiyuan/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#chunfeng_huayu_zhang", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
