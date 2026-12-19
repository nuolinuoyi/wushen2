/* 炉前役 —— 昆吾山小怪：给旧炉子添了几百年柴的人，脸被火烤得看不出年纪。 */
this.inherits(MONSTER);
this.set({
    name: "炉前役", gender: 1, score: 7,
    desc: "一个佝偻的汉子，赤着膀子，肋下到肩头全是被炉火燎过又长好的白疤，密密麻麻像一幅褪色的图。他腰间别着一把铁钳，手里拖着半截烧焦的鼓风管，一步一喘地绕着废炉打转，往一座又一座熄了的炉眼里吹气；每吹一口，他就被自己的炉灰呛得直咳，咳完了又接着吹。有人拦他的路，他抬起头，浑浊的眼睛里映着火：「别挡着，炉还等着呢。」"
});
WORLD.XZ.monster(this, 3200, "normal");
this.skill_map(["force", 3200], ["unarmed", 3160], ["dodge", 3160], ["chuanxiao_lieyun_shou", 3190, "unarmed"], ["zoubi_linyuan_bu", 3180, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_luqianyi_hui", name: "炉灰迷眼", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被一口炉灰糊了满脸：命中下降", prop: { mz_per: -15 } });
        target.send_room("<hiy>炉前役鼓腮一吹，一蓬温热的炉灰兜头盖脸扑向$N，呛得$N眼泪都出来了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/kunwu_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/kunwu/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#duanbo_dinglang_qiang", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
