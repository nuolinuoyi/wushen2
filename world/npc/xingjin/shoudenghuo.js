/* 守灯火 —— 星烬原小怪：拾烬台边守灯的老妇，灯里的火一年四季不灭，油是自己熬的。 */
this.inherits(MONSTER);
this.set({
    name: "守灯火", gender: 2, score: 7,
    desc: "拾烬台的石墩边坐着个老妇，膝上搁着一盏旧铜灯，灯身被烟气熏得发黑，灯罩擦得极亮。灯里那点火不大，却稳稳地立着，任风怎么吹都不偏。她一手护着灯，一手拿着一根银簪，时不时伸进去挑一挑灯芯，挑一下，火就亮一分。旁边石墩上坐过很多人，喝过她的水，也借过她的火，借火的人有的还回来了，有的没有；她也不问。你走近时，她把灯往前递了递，火苗照在你脸上：「借火要还的。」话音未落，灯焰忽然一蹿，拉成一条笔直的火线，直射过来。",
});
WORLD.XZ.monster(this, 6110, "normal");
this.skill_map(["force", 6110], ["sword", 6080], ["dodge", 6070], ["baoyi_wending_jing", 6100, "force"], ["zhending_jian_jing", 6095, "sword"], ["huijin_bu", 6085, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_shoudeng_mang", name: "灯眩", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被灯芯一挑，眼前一片白：命中下降", prop: { mz_per: -13 } });
        target.send_room("<hiy>守灯火用银簪一挑灯芯，那点火猛地一亮，白得刺眼；$N眼前花了一瞬，只看得见一片晃动的光。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xingjin_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xingjin/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#huijin_bu", min: 1, max: 1, odds: 80 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
