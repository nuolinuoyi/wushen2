/* 盟鸥女 —— 忘机渚小怪：与鸥结盟的水边女子；鸥落她肩，鸥飞她不动，像她本来就是洲上的一根芦苇。 */
this.inherits(MONSTER);
this.set({
    name: "盟鸥女", gender: 2, score: 7,
    desc: "浅滩水边蹲着个白衣女子，裙裾浸在水里也不在意，一只白鸥正歇在她肩头，低头用喙理她鬓边的碎发。她伸手在水面轻轻一划，指尖带起一线水纹，水纹散开，竟有一小群白鸥循着那线水纹游了过来。她回头看见你，笑了笑，笑意很淡，像水面上的光，一晃就过：「它们不怕你，是还不知道你是来做什么的。等人走近了，它们就让开；可我总得留一留，问问来人，是想看看，还是想带走什么。」说着，她肩上那只白鸥扑棱一声飞起，她整个人随之一转，白衣在水中旋开，像振翅。",
});
WORLD.XZ.monster(this, 5540, "normal");
this.skill_map(["force", 5540], ["dodge", 5505], ["unarmed", 5505], ["taiwei_wenxin_pian", 5535, "force"], ["wangji_oubu", 5530, "dodge"], ["nianhua_yixiao_zhang", 5535, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_mengou_jing", name: "惊鸥", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被惊起的鸥群扑得心烦意乱：命中与防御下降", prop: { mz_per: -10, fy_per: -8 } });
        target.send_room("<hiy>盟鸥女白衣一振，惊起一滩白鸥，几十双翅膀在$N眼前扑扑乱扇，羽风扫得$N睁不开眼，心神也跟着一乱。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wangji_yu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wangji/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#wangji_wuxin_zhang", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);