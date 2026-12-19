/* 灯下人 —— 归墟小怪：万灯廊里灯下坐得最久的那一位，早忘了自己姓什么，只记得要护住这盏灯。 */
this.inherits(MONSTER);
this.set({
    name: "灯下人", gender: 1, score: 7,
    desc: "一盏旧灯下坐着个灰袍人，头微低，双手拢在膝前，像是在护着灯焰不被廊风扑灭。他的脸半明半暗，亮的那半边年轻得像少年，暗的那半边却皱得像是老者；没人知道他在灯下坐了多少年。听见脚步近了，他也不站起，只把一只手缓缓抬起来，朝来人比了个「嘘」的手势——可那只手却比任何兵器都要近。"
});
WORLD.XZ.monster(this, 3960, "normal");
this.skill_map(["force", 3960], ["unarmed", 3920], ["parry", 3920], ["bahuang_kouque_shou", 3950, "unarmed"], ["kouguan_shouye_jue", 3940, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_dengxia_yin", name: "灯影", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被灯影晃了一下眼：命中、闪避下降", prop: { mz_per: -10, ds_per: -10 } });
        target.send_room("<hiy>灯下人伸手一拂，灯焰猛地一晃，整条廊子的影子齐齐跳了一下，$N眼前一花，竟没看清那只手是从哪儿来的。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/guixu_ying", min: 1, max: 2, odds: 2400 },
    { obj: "eq/guixu/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#bahuang_kouque_shou", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
