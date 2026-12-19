/* 律下囚 —— 天律台小怪：当年也曾登台问律的人，被一条律困在阶上，从此再也下不去。 */
this.inherits(MONSTER);
this.set({
    name: "律下囚", gender: 1, score: 7,
    desc: "一个衣衫褴褛的人，脚踝上套着一圈极细的素绢，绢的另一头系在石阶上，那绢看着一挣就断，却不知已绊住了他多少年。他背对着来人坐在阶上，一遍一遍数着阶面上的字，数到某一条便停住，反复念，念得嘴唇发白。听见脚步声，他猛地回头，眼里全是血丝，声音却压得极低：「你也是来问律的？别问。问了，就要留下来的。」说着，他自己先撑着阶沿站了起来，朝人迎上去，像要替谁把那一条律先挡一挡。"
});
WORLD.XZ.monster(this, 4980, "normal");
this.skill_map(["force", 4980], ["dodge", 4945], ["unarmed", 4945], ["nianhua_yixiao_zhang", 4975, "unarmed"], ["zoubi_linyuan_bu", 4965, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_lvqiu_chan", name: "绊绢", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被素绢绊了一下，脚步一乱：闪避下降", prop: { ds_per: -14 } });
        target.send_room("<hiy>律下囚脚踝上那圈素绢一甩，在$N脚下一缠，那绢细得几乎看不见，$N却结结实实踉跄了一步。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/tianlv_jin", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianlv/chi", min: 1, max: 1, odds: 150 },
    { obj: "book/book#tianlv_feigui", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
