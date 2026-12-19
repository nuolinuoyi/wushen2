/* 星童石像 —— 白露观星台小怪：捧灯引路的石雕童子。 */
this.inherits(MONSTER);
this.set({
    name: "星童石像", gender: 1, score: 6,
    desc: "一尊不过三尺高的石雕童子，梳着双髻，双手捧着一盏早就不亮的石灯，灯盏里盛着半盏灰白的星砂。它原是立在台阶旁引路的，如今台塌了路也断了，它却还在走——一步一步，沿着残破的台阶往上挪，每挪一步，脚下就落下几粒星砂。"
});
WORLD.XZ.monster(this, 1480, "normal");
this.skill_map(["force", 1480], ["unarmed", 1450], ["liuguang_yinxi_jue", 1480, "force"], ["bengyue_zhang", 1460, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "xz_xingtong", "眯眼", 5000, { mz_per: -12 }, "星砂迷了眼：命中下降 12%");
        target.send_room("<hiy>星童石像把石灯一倾，半盏星砂泼了$N一脸，细碎的光点晃得$N睁不开眼。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xingsha", min: 1, max: 1, odds: 2400 },
    { obj: "eq/guanxing/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#wanxiang_xingluo_qi", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
