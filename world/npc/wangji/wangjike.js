/* 忘机客 —— 忘机渚小怪：在洲上住了多年的隐居客；他忘了许多事，却总记得有人欠他一句没说完的话。 */
this.inherits(MONSTER);
this.set({
    name: "忘机客", gender: 1, score: 8,
    desc: "浅滩边一块平石上坐着个形容落拓的中年人，一身素衫洗得发灰，赤着足，脚边放着一只斜倒的旧酒葫芦，葫芦口落了几片芦花。他半眯着眼看水面的鸥鸟，看得入神，你走到近前他也没动。好一会儿，才慢悠悠地开口：「你是来找谁的？这洲上的人，久了都会忘事。我忘了我姓什么，忘了从哪儿来，忘了那年冬天为何要渡这条水。」他顿了顿，转过脸来，眼神忽然清亮得吓人：「可有一样我没忘——你身上这股气，我见过。来，让我想想，是在哪儿见的。」他撑着膝头站起来，赤足踏在碎石上，脚下却不发一点声响。",
});
WORLD.XZ.monster(this, 5580, "normal");
this.skill_map(["force", 5580], ["dodge", 5545], ["unarmed", 5545], ["taiwei_zuowang_jing", 5575, "force"], ["wangji_oubu", 5570, "dodge"], ["wangji_wuxin_zhang", 5575, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_wangjike_yi", name: "忘形", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被他一掌按得忘了自己要出什么招：普攻速度与命中下降", prop: { gjsd_per: -10, mz_per: -10 } });
        target.send_room("<hiy>忘机客赤足一闪，掌缘在$N胸口轻轻一按，力道不重，$N脑子里却忽然空了一片，像忘了自己下一步要做什么，身子跟着一迟。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wangji_yu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wangji/zhang", min: 1, max: 1, odds: 150 },
    { obj: "book/book#wangji_wuxin_zhang", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);