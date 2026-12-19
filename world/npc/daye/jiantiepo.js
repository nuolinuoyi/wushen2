/* 检铁婆 —— 大冶小怪：守着赤心膛验料的老婆子，一柄小锤敲三下，听音便知这块铁掺了几分假。 */
this.inherits(MONSTER);
this.set({
    name: "检铁婆", gender: 2, score: 7,
    desc: "一个干瘦的老婆子，腰间挂着七八柄大小不一的检铁锤，最细的那一柄只有小指粗。她站在赤心膛的铁钩之间，挨个敲那些挂着的旧兵器，敲一下，侧耳听一听，脸上便露出一种说不清是满意还是嫌弃的神色。敲到你面前时，她抬起浑浊的眼睛看了你一眼，把小锤往掌心一拍：「是块料，还是块渣，敲三下就知道了。」"
});
WORLD.XZ.monster(this, 4280, "normal");
this.skill_map(["force", 4280], ["parry", 4245], ["blade", 4245], ["kouguan_shouye_jue", 4270, "parry"], ["zhaoye_fenguang_dao", 4270, "blade"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_jiantie_qiao", name: "敲料", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被小锤敲在骨节上，护势一散：防御、闪避下降", prop: { fy_per: -8, ds_per: -8 } });
        target.send_room("<hiy>检铁婆手腕一转，那柄最细的小锤「叮」的一声敲在$N肩井上，敲得$N整个肩头都麻了一麻。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/chixin_tie", min: 1, max: 2, odds: 2400 },
    { obj: "eq/daye/jian", min: 1, max: 1, odds: 150 },
    { obj: "book/book#bailian_cuifeng_qiang", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
