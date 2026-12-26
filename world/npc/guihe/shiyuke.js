/* 拾羽客 —— 归鹤岭小怪：背着一只大竹篓满岭捡鹤羽的人，篓里的羽，每一根都被他分过长短。 */
this.inherits(MONSTER);
this.set({
    name: "拾羽客", gender: 1, score: 8,
    desc: "振羽台边蹲着个背着大竹篓的汉子，竹篓比人还高，篓口用三道草绳扎着，绳缝里冒出密密的白羽。他蹲在台面的松针上，把一根根羽毛捡起来，对着光看，看见羽尖完整就放进篓里，看见羽尖断了，就随手插在自己衣领上。衣领上已经插了七八根，白花花围了半圈。他抬头看你，咧嘴一笑：「岭上一年要换上万根羽，风一刮，满山都是；换下来的羽，鹤不要了，我得要。」他把指间的羽往你眼前一亮，那根羽梗已经被磨得又细又硬，像一根针。",
});
WORLD.XZ.monster(this, 6550, "normal");
this.skill_map(["force", 6550], ["unarmed", 6525], ["dodge", 6525], ["kongsang_yinsi_jing", 6545, "force"], ["guihe_zhang", 6540, "unarmed"], ["huijin_bu", 6535, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0) {
        this.yu_n = (this.yu_n || 0) + 1;
        if (this.yu_n % 4 === 0) {
            target.send_room("<hir>拾羽客从竹篓里抓出一把白羽往空中一撒，白羽打着旋儿飘下来，每一根羽尖都朝着$N；他双掌一合，满空的白羽齐齐一收，像一只大鸟扑落下来——「撒羽」！</hir>", this);
            target.damage2(Math.round(this.gj * 1.25), this);
            WORLD.COMBAT.killCheck(this, target);
            if (target.hp > 0) target.add_status({ id: "xz_sayu_debuff", name: "羽掩", duration: 4500, downside: true, no_diff: true, override: 2, desc: "满眼都是飘落的白羽，看不清对手：命中、闪避下降", prop: { mz_per: -13, ds_per: -10 } });
        }
    }
};
this.set_drop(
    { obj: "res/guihe_ling", min: 1, max: 2, odds: 2400 },
    { obj: "eq/guihe/xue", min: 1, max: 1, odds: 140 },
    { obj: "book/book#guihe_zhang", min: 1, max: 1, odds: 70 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
