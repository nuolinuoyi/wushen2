/* 云电蝠 —— 古雷池小怪：紫云底下飞的东西，翅膀上总带着噼啪的细响。 */
this.inherits(MONSTER);
this.set({
    name: "云电蝠", gender: 1, score: 7,
    desc: "一只巴掌大的灰紫色蝙蝠，双翼张开比两只手掌还宽，翼膜薄得能透光，膜上细细的脉络里游走着一丝丝银白的电光。它贴着池面飞得极低，翅尖偶尔点在水上，那一点水面便亮一下，又很快消下去。"
});
WORLD.XZ.monster(this, 2350, "normal");
this.skill_map(["force", 2350], ["dodge", 2320], ["bite", 2320], ["taotie_tuntian_shi", 2350, "bite"], ["talin_xunfeng_bu", 2320, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.add_status({ id: "xz_yundian_dian", name: "电麻", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被云电蝠的电丝抽中：命中下降", prop: { mz_per: -15 } });
        target.send_room("<hiy>云电蝠擦着$N耳畔掠过，翼膜上的银丝一颤，一线电光啪地抽在了$N颈侧。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/leizhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/leichi/yi", min: 1, max: 1, odds: 150 },
    { obj: "eq/leichi/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#chuanxiao_lieyun_shou", min: 1, max: 1, odds: 160 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
