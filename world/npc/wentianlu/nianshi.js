/* 执念石 —— 问天古道小怪：山道旁的石核被千万人的执念浸出来的东西。 */
this.inherits(MONSTER);
this.set({
    name: "执念石", gender: 1, score: 8,
    desc: "一块足有一人高的青黑巨石，生在山道边的崖壁上，半边身子长进了岩缝里。石面上密密麻麻刻满了字——「我要活着回去」「我偏不信命」「再走一级就好」「我答应过她的」——字迹深浅不一，有的被后来者的刻痕盖住，又被人重新刻过。你盯着看时，那些字迹像活了，在石面上缓缓蠕动起来。"
});
WORLD.XZ.monster(this, 1900, "normal");
this.skill_map(["force", 1900], ["parry", 1860], ["jieyu_buzhou_jing", 1900, "force"], ["taiwei_wenxin_pian", 1900, "force"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        target.add_status({ id: "seal_pfm", name: "执念", duration: 3500, downside: true, no_diff: true, override: 2, desc: "被石上的执念压住心神：3.5秒内无法施展绝招", start_msg: "$n脑中嗡嗡作响，那些刻在石上的话一句句往心里钻，竟提不起半分战意。" });
    }
};
this.set_drop(
    { obj: "res/wentian_shi", min: 1, max: 2, odds: 2800 },
    { obj: "eq/wentian/huan", min: 1, max: 1, odds: 140 },
    { obj: "book/book#fuhai_fantian_zhang", min: 1, max: 1, odds: 40 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 800 }
);
