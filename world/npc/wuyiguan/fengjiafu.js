/* 缝甲妇 —— 无衣关小怪：同袍营里替阵亡的人缝补旧甲的妇人，一针一线都认得出来是谁的甲。 */
this.inherits(MONSTER);
this.set({
    name: "缝甲妇", gender: 2, score: 7,
    desc: "火堆旁坐着个半老的妇人，膝上摊着一件拆开的旧甲，甲片在她指间碰出细碎的响。她低着头穿针引线，针脚又密又匀，缝到一半，会停下来用指腹摸一摸甲片内侧，像在认那上面的旧痕是谁留下的。有人问她替谁缝，她也不答，只把手中那根长长的缝甲针在火苗上过了过，针尖烧得微微发红：「甲破了，总得有人缝，不然下一场风沙来了，穿它的人怎么办。」说完她抬手把针往你身前一递，那针又细又长，竟比寻常鞭子还活。",
});
WORLD.XZ.monster(this, 5240, "normal");
this.skill_map(["force", 5240], ["parry", 5205], ["whip", 5205], ["tongze_jue", 5235, "force"], ["weibian_sanjue_suo", 5225, "whip"], ["tianxin_shoulu_jue", 5225, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_fengjia_zhen", name: "缀甲", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被长针在甲缝上一缀，动作被牵住：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>缝甲妇手腕一绕，那根细长银针在$N衣甲缝隙里一穿一引，竟像真在缝补什么，$N只觉身上一紧，出手便慢了半拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuyi_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wuyiguan/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#tongze_jue", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);