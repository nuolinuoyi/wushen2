/* 守槎妪 —— 墟海小怪：守着一排补了几百年的旧帆，谁想动那些帆，她便拿针当剑使。 */
this.inherits(MONSTER);
this.set({
    name: "守槎妪", gender: 1, score: 7,
    desc: "一个头发花白的老妇人，盘腿坐在虚潮眼边，膝上摊着一面永远补不完的旧帆。她手里的骨针有半尺长，针眼里穿着一根灰白的线，线头一直垂到潮眼里去，不知有多长。每缝一针，她就要低头朝潮眼里看一眼，嘴里喃喃念着什么；有人走近，她也不抬头，只把那根骨针在指间转了个圈：「帆还没补好呢，你急什么？」"
});
WORLD.XZ.monster(this, 3100, "normal");
this.skill_map(["force", 3100], ["parry", 3060], ["unarmed", 3060], ["kouguan_shouye_jue", 3090, "parry"], ["bengyue_zhang", 3080, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shoucha_feng", name: "缝线", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被灰线缝住了衣角与气脉：闪避、招架下降", prop: { ds_per: -10, zj_per: -8 } });
        target.send_room("<hiy>守槎妪探针一挑，那根灰白的线头竟自己绕上$N的手腕，打了个小巧的结，结一紧，$N整个人都僵了僵。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xuchao_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xuhai/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#kouguan_shouye_jue", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
