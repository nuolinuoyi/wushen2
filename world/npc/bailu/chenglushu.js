/* 承露姝 —— 白露汀小怪：跪在石盆前挑露珠的少女，指腹沾着露，抬手之间凉意就跟着走。 */
this.inherits(MONSTER);
this.set({
    name: "承露姝", gender: 2, score: 8,
    desc: "穿林径的青石旁跪着个素衣少女，发上用一根竹簪松松挽着，衣袖挽到肘上，露出一双被水泡得发白的手。她面前摆着那只敞口陶碗，碗里的露水映着她的脸；她伸出一根手指，极轻地点在碗面上，点了一下，指尖便托起一颗滚圆的露珠，露珠在指腹上转了一圈，不破，也不落。她把指腹凑到眼前看那颗露，看得很专注，像能从里头看出什么来。你走近时，她头也不抬：「一颗露，是一整夜天的事。你踩它一下，它就没了。」说着，指尖一弹，那颗露珠直直飞向你的眉心。",
});
WORLD.XZ.monster(this, 6400, "normal");
this.skill_map(["force", 6400], ["throwing", 6375], ["dodge", 6370], ["kongsang_yinsi_jing", 6395, "force"], ["shijin_jue", 6385, "throwing"], ["huijin_bu", 6380, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0) {
        this.lu_n = (this.lu_n || 0) + 1;
        if (this.lu_n % 4 === 0) {
            target.send_room("<hir>承露姝十指连弹，十几颗露珠一齐打到$N身上；露珠一沾衣便炸开，冷意顺着骨头缝往里钻——「碎露」！</hir>", this);
            target.damage2(Math.round(this.gj * 1.25), this);
            WORLD.COMBAT.killCheck(this, target);
            if (target.hp > 0) target.add_status({ id: "xz_chenglu_leng", name: "冷露", duration: 4500, downside: true, no_diff: true, override: 2, desc: "露水入骨，血脉发紧：普攻速度、闪避下降", prop: { gjsd_per: -11, ds_per: -10 } });
        }
    }
};
this.set_drop(
    { obj: "res/bailu_zhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/bailu/xue", min: 1, max: 1, odds: 140 },
    { obj: "book/book#chenglu_jianxin_jing", min: 1, max: 1, odds: 70 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
