/* 吞声童 —— 无何乡小怪：巷口那个不哭也不笑的孩子，谁跟他说话，他就把声音咽下去。 */
this.inherits(MONSTER);
this.set({
    name: "吞声童", gender: 1, score: 7,
    desc: "巷口的墙根下蹲着个七八岁的孩子，腮帮子鼓鼓的，嘴里像含着什么东西，说起话来瓮声瓮气：「嘘——你听见了没有？」他放缓了口气，「刚才有人在喊，喊得可响了，是我把它咽下去的。」他指了指自己的肚子，「咽下去就不吵了。你要是叫出声来，我就得连你一块儿咽。」他说这话时，腮帮子又鼓了一下，喉头滚动，一阵极轻的闷响从他喉咙里传出来，闷响过处，四周的空白都跟着轻轻一震。",
});
WORLD.XZ.monster(this, 6720, "normal");
this.skill_map(["force", 6720], ["bite", 6700], ["unarmed", 6700], ["kongsang_yinsi_jing", 6715, "force"], ["pengding_tunyuan_jue", 6710, "bite"], ["kongzhi_zhang", 6705, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_tunsheng_men", name: "闷", duration: 4500, downside: true, no_diff: true, override: 2, desc: "胸口闷得像被咽下去半口气：命中、防御下降", prop: { mz_per: -11, fy_per: -10 } });
        target.send_room("<hiy>吞声童腮帮子一鼓，喉头咕噜一声，$N胸口也跟着一闷，像有半口气被人生生咽了下去。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuhe_chen", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wuhe/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#kongzhi_zhang", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
