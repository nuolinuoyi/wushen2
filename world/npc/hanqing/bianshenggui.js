/* 编绳鬼 —— 汗青小怪：专替人把散了的简重新编起来的鬼，编好了不肯松手，一并连人也要编进去。 */
this.inherits(MONSTER);
this.set({
    name: "编绳鬼", gender: 1, score: 8,
    desc: "一团由无数根皮绳绞成的影子，绳头长长短短垂着，垂到地上便自己打了结。它蹲在断简林里，把散落的竹简一卷一卷拾起来，手指翻得飞快，皮绳在简上穿进穿出，三下两下便编得方正。编完一卷，它便捧起来在眼前摇一摇，听见简页相击的脆响，那张绳网似的脸上便咧开一道缝，像笑。有东西从旁经过，它低着头也不看，只把手里的绳头往那东西的方向一递——那是一根还没编完的绳，另一头悬着，正等着绕上点什么。"
});
WORLD.XZ.monster(this, 4400, "normal");
this.skill_map(["force", 4400], ["parry", 4365], ["whip", 4365], ["kouguan_shouye_jue", 4395, "parry"], ["weibian_sanjue_suo", 4400, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_biansheng_chan", name: "缠绳", duration: 4000, downside: true, no_diff: true, override: 2, desc: "手腕被皮绳缠了一道：闪避下降", prop: { ds_per: -14 } });
        target.send_room("<hiy>编绳鬼手里的皮绳「唰」地绕上$N手腕，打了一个活结又松开，$N只觉腕上一紧，脚下跟着一滞。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/shanyu_jian", min: 1, max: 2, odds: 2400 },
    { obj: "eq/hanqing/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#weibian_sanjue_suo", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
