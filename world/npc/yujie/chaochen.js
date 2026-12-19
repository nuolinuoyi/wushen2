/* 无面朝臣 —— 玉阙崩阶小怪：捧着笏板、看不清面孔的朝服影子。 */
this.inherits(MONSTER);
this.set({
    name: "无面朝臣", gender: 1, score: 8,
    desc: "一身绛紫朝服穿得极整齐，腰间鱼袋、头上梁冠一丝不乱，手中的象牙笏板被汗浸得发黄。唯独那张脸——不是没有五官，是你每次看清了一处，那处便悄悄换了个位置。它朝你拱了拱手，像是在等你先开口启奏。"
});
WORLD.XZ.monster(this, 1060, "normal");
this.skill_map(["force", 1060], ["dodge", 1030], ["parry", 1030], ["taiwei_qingxin", 1060, "force"], ["qingming_jianlan", 1060, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        target.add_status({ id: "xz_chaochen", name: "启奏", duration: 2000, is_busy: true, downside: true, no_diff: true, override: 2, start_msg: "$n被那朝臣一拱手问得一怔，竟下意识地站住要答话。" });
    }
};
this.set_drop(
    { obj: "res/yuqi", min: 1, max: 2, odds: 2800 },
    { obj: "eq/yujie/huan", min: 1, max: 1, odds: 140 },
    { obj: "book/book#liuguang_yinxi_jue", min: 1, max: 1, odds: 160 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 600 }
);
