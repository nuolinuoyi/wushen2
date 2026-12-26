/* 扫碑者 —— 太虚阙小怪：残碑林里推着石碾扫碑的人，碑上的字都被他扫没了，他还在一遍一遍地扫。 */
this.inherits(MONSTER);
this.set({
    name: "扫碑者", gender: 1, score: 7,
    desc: "残碑林中推着一架石碾，碾子不大，碾盘却有半人高，碾面磨得极光。他弓着腰，推着碾子贴着一块断碑来回碾，碾得极慢，碾过之处，碑面更平了一分。碾子没有柄，他的手直接按在碾盘上，掌心的皮被磨得又厚又亮。听见脚步，他停了停，抬起袖子擦了擦额角：「这些碑原来都是有字的，刻得很深，怎么碾都碾不平。后来有一天，我推着推着，字没了。」他拍了拍碾盘，「没了就没了，碑还立着。」说着，双手一推，石碾顺着碑面滑下来，碾缘滚向你脚边。",
});
WORLD.XZ.monster(this, 6930, "normal");
this.skill_map(["force", 6930], ["club", 6910], ["parry", 6905], ["kongsang_yinsi_jing", 6925, "force"], ["wanren_kaishan_gun", 6920, "club"], ["chenglu_jianxin_jing", 6910, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_saobei_ya", name: "碾", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被石碾一压，气血滞住：防御、普攻速度下降", prop: { fy_per: -12, gjsd_per: -9 } });
        target.send_room("<hiy>扫碑者把石碾一推，碾缘顺着$N的小腿轻轻一滚，$N只觉骨头都被压得一沉，脚下一软。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/taixu_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/taixu/xue", min: 1, max: 1, odds: 120 },
    { obj: "book/book#kongsang_jian", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
