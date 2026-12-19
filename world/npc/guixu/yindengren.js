/* 引灯人 —— 归墟小怪：站在墟口替后来人点灯，一盏灯接一盏灯，点了不知多少年。 */
this.inherits(MONSTER);
this.set({
    name: "引灯人", gender: 1, score: 6,
    desc: "一个裹着灰旧披风的瘦子，兜帽压得很低，只露出半张苍白瘦削的下巴。他左手提着一只竹篮，篮里堆满了一盏盏拳头大的小铜灯，都没点着；右手捏着一根一尺长的灯芯，指尖一捻便亮起一点豆大的火苗。每见有人从裂口边走过，他就先从篮里取出一盏小灯，点亮，递到那人面前，轻声说：「拿一盏吧，底下黑。」"
});
WORLD.XZ.monster(this, 3850, "normal");
this.skill_map(["force", 3850], ["throwing", 3810], ["parry", 3810], ["zhezhu_xianyu_biao", 3840, "throwing"], ["kouguan_shouye_jue", 3820, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_yindeng_xin", name: "灯芯烫", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被灯芯燎了一下，衣甲焦了一块：防御下降", prop: { fy_per: -10 } });
        target.send_room("<hiy>引灯人指尖一弹，一点豆大的火苗落在$N衣角上，明明只有一点，却烧出一个焦黑的洞。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/guixu_ying", min: 1, max: 2, odds: 2400 },
    { obj: "eq/guixu/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#xuanji_yuheng_zhu", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
