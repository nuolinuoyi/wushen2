/* 焦甲禁卫 —— 劫火废京小怪：守着宫道的旧朝禁军。 */
this.inherits(MONSTER);
this.set({
    name: "焦甲禁卫", gender: 1, score: 8,
    desc: "一具披着完整明光铠的高大身影，甲片被火烤成了焦褐色，甲缝里渗出暗红的余温。他还保持着生前的岗哨姿态，长戟拄地，腰背挺直，头盔下的面孔早已烧没，只剩一块焦炭似的轮廓。你从他身前三步走过，那柄长戟缓缓抬了起来，横在你要走的路上——他的岗还没下。"
});
WORLD.XZ.monster(this, 1700, "normal");
this.skill_map(["force", 1700], ["staff", 1660], ["parry", 1660], ["lieyun_chuanxiao", 1670, "staff"], ["chiwu_lieyun_qiangu", 1700, "staff"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        target.add_status({ id: "xz_jiaoji", name: "拦路", duration: 1800, is_busy: true, downside: true, no_diff: true, override: 2, start_msg: "$n被那柄横过来的长戟架住了去路，整个人被逼得后退半步。" });
    }
};
this.set_drop(
    { obj: "res/jiehuo_tan", min: 1, max: 2, odds: 2800 },
    { obj: "eq/huozhong/huan", min: 1, max: 1, odds: 140 },
    { obj: "book/book#tunri_shixing_jue", min: 1, max: 1, odds: 60 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 700 }
);
