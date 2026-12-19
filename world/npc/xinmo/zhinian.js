/* 执念 —— 问天崖·心魔劫小怪：你放不下的那件事。 */
this.inherits(MONSTER);
this.set({
    name: "执念", gender: 2, score: 10,
    desc: "云气里浮出一个模糊的影子，依稀是个女子的身形，手里捧着一盏将熄未熄的灯。她走得很慢，每走一步，灯火就暗一分，她的身形也随之淡一分。你只是多看了一眼，心里就莫名其妙地一紧，像是忘了一件极要紧的事。"
});
WORLD.XZ.monster(this, 970, "normal");
this.skill_map(["bite", 970], ["dodge", 930], ["unarmed", 970], ["youquan_shihun_zhua", 970, "unarmed"], ["jiuyou_wuying_shen", 930, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && Math.random() < 0.3) {
        WORLD.XZ.debuff(target, "chi_nian", "执念", 6000, { mz_per: -12, ds_per: -8 }, "被执念攫住心神：命中与躲闪各降");
        target.send_room("<hiz>执念捧灯回眸，$N心头一颤，眼前灯火晃了晃。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/daoxin", min: 1, max: 1, odds: 2200 },
    { obj: "st/xuanjing", min: 30, max: 50, odds: 4000 }
);
