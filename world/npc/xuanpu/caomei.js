/* 草魅 —— 悬圃残苑小怪：药畦里一株成了精的草，叶子一张一合，能吐出一股甜得发腻的花粉。 */
this.inherits(MONSTER);
this.set({
    name: "草魅", gender: 0, score: 8,
    desc: "一丛比人腰还高的草，叶片宽厚，边缘卷着一圈暗紫色的纹，底下是一簇乱须似的根，走起路来一跳一跳。草心处探出一朵半张的紫花，花心里生着一团软软的白绒，你一走近，白绒便无风自颤，抖落星星点点的黄粉。那股气味极甜，甜得有些发闷。"
});
WORLD.XZ.monster(this, 2510, "normal");
this.skill_map(["force", 2510], ["dodge", 2480], ["throwing", 2480], ["wanxiang_xingluo_qi", 2510, "throwing"], ["huifeng_luoyan_bu", 2480, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.add_status({ id: "xz_caomei_fen", name: "花毒", duration: 4000, downside: true, no_diff: true, override: 2, desc: "甜腻的花粉钻进了喉咙：普攻速度下降", prop: { gjsd_per: -14 } });
        target.send_room("<hiy>草魅花心一颤，一团黄粉扑面抖落，$N吸进半口，喉间顿时又甜又腻，手脚发沉。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xuanpu_guo", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xuanpu/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#jiejiang_duanlan_jian", min: 1, max: 1, odds: 170 },
    { obj: "book/book#buzhou_yutian_jue", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
