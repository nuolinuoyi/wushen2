/* 迷心狐 —— 荒祠狐火小怪：眼睛会勾人的小狐。 */
this.inherits(MONSTER);
this.set({
    name: "迷心狐", gender: 2, score: 14,
    desc: "一只比家猫略大的赤狐，毛色火红，四只爪子却雪白。它蹲在供桌的残角上，一条尾巴蓬松地垂下来，尾尖那一簇绿火一动不动地燃着。它的眼睛是琥珀色的，你与它对视时，会觉得那双眼里的光正一点一点地往你脑子里渗。"
});
WORLD.XZ.monster(this, 260, "normal");
this.skill_map(["bite", 260], ["dodge", 240], ["qingluan_chengfeng", 260, "dodge"], ["sword", 260], ["qingming_jianlan", 260, "sword"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && Math.random() < 0.3) {
        WORLD.XZ.debuff(target, "mixin", "迷心", 6000, { mz_per: -12 }, "被狐目所惑：命中下降 12%");
        target.send_room("<hiz>$N望进迷心狐琥珀色的眼睛，神思忽然恍了一恍。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/huhuo_dengxin", min: 1, max: 2, odds: 3000 },
    { obj: "eq/huci/suo", min: 1, max: 1, odds: 450 },
    { obj: "eq/huci/xue", min: 1, max: 1, odds: 450 },
    { obj: "book/book#qingluan_chengfeng", min: 1, max: 1, odds: 220 }
);
