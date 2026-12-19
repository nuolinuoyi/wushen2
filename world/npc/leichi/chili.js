/* 池鲤 —— 古雷池小怪：黑水里养了千年的鲤鱼，鳞片上全是雷纹，一摆尾便是一声闷响。 */
this.inherits(MONSTER);
this.set({
    name: "池鲤", gender: 1, score: 8,
    desc: "一条半人高的黑鲤，不知怎么离了水，在池岸上直挺挺地立着，尾鳍一弹一弹，每弹一下，身上便有一圈暗银的雷纹亮过去。它的鳞片又厚又硬，缝隙里嵌着细细的焦渣；两只眼睛鼓鼓地凸在头顶，像两颗浸了油的琉璃珠，一眨不眨地瞪着你。"
});
WORLD.XZ.monster(this, 2360, "normal");
this.skill_map(["force", 2360], ["dodge", 2330], ["unarmed", 2330], ["bengyue_zhang", 2360, "unarmed"], ["huifeng_luoyan_bu", 2330, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "xz_chili_zhen", "震尾", 5000, { fy_per: -10 }, "震尾：被鱼尾拍得气血一翻，护体松动");
        target.send_room("<hiy>池鲤尾巴猛地一甩，正拍在$N腰侧，那一拍竟带出一声闷雷似的响。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/leizhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/leichi/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#chuanxiao_lieyun_shou", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
