/* 雾影 —— 云梦泽小怪：雾浓到一定地步，就会自己站起来走路。 */
this.inherits(MONSTER);
this.set({
    name: "雾影", gender: 1, score: 7,
    desc: "一团人形的白雾，边缘虚得化在水汽里，看不清手足，也看不清面目。它走起来没有一点声音，只在湿泥上留下一串浅浅的圆印，像有人把一瓢水洒在了地上。雾影偶尔会凝出一只手的形状，朝你轻轻挥一下，那动作竟像是在打一个迟到了许多年的招呼。"
});
WORLD.XZ.monster(this, 2200, "normal");
this.skill_map(["force", 2200], ["dodge", 2160], ["club", 2160], ["bengshi_liebei_gun", 2200, "club"], ["huifeng_luoyan_bu", 2160, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_wuying_mi", name: "蒙雾", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被雾影缠住了面门：命中、闪避俱降", prop: { mz_per: -12, ds_per: -10 } });
        target.send_room("<hiy>雾影忽然散开又合拢，一碗凉雾整个罩在了$N脸上，眼前白茫茫一片。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/mengze_lian", min: 1, max: 2, odds: 2400 },
    { obj: "eq/yunmeng/yi", min: 1, max: 1, odds: 150 },
    { obj: "eq/yunmeng/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#huifeng_luoyan_bu", min: 1, max: 1, odds: 160 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
