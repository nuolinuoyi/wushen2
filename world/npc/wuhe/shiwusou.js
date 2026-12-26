/* 失物叟 —— 无何乡小怪：空井巷里守着失物堆的老翁，谁丢了什么他都捡，捡了却再也记不起那东西是谁的。 */
this.inherits(MONSTER);
this.set({
    name: "失物叟", gender: 1, score: 8,
    desc: "空井巷的井沿上靠着一堆东西：破鞋、旧伞、断簪、褪色的荷包、一截烧了一半的蜡烛，堆得比人还高，堆里插着一根竹竿，竿头挂着块木牌，牌上歪歪扭扭写着四个字：「失物招领」。老翁蹲在堆前，一件一件地拿起来看，看完了放回去，放得很轻。「都是乡里人忘在这儿的。」他头也不抬，「忘得干净，连『忘』都忘了。我替他们看着，等哪天有人想起来——」他忽然顿住，抬头看你，眼神里有一点奇怪的光，「你身上，有没有一样东西，是你自己也记不得从哪儿来的？」他说话间，手已经从那堆东西里抽出一样，反手朝你递了过来。",
});
WORLD.XZ.monster(this, 6740, "normal");
this.skill_map(["force", 6740], ["staff", 6715], ["parry", 6715], ["baoyi_wending_jing", 6735, "force"], ["bailu_chuanlin_qiang", 6730, "staff"], ["chenglu_jianxin_jing", 6720, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0) {
        this.wu_n = (this.wu_n || 0) + 1;
        if (this.wu_n % 4 === 0) {
            target.send_room("<hir>失物叟从堆里抽出一把旧锁，锁梁一合，「咔」的一声扣在$N手腕上；锁是空的，却沉得压手——「失物锁」！</hir>", this);
            target.damage2(Math.round(this.gj * 1.25), this);
            WORLD.COMBAT.killCheck(this, target);
            if (target.hp > 0) target.add_status({ id: "xz_shiwu_suo", name: "旧锁", duration: 4500, downside: true, no_diff: true, override: 2, desc: "腕上像扣着把看不见的旧锁：普攻速度、闪避下降", prop: { gjsd_per: -12, ds_per: -10 } });
        }
    }
};
this.set_drop(
    { obj: "res/wuhe_chen", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wuhe/xue", min: 1, max: 1, odds: 140 },
    { obj: "book/book#bailu_chuanlin_qiang", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
