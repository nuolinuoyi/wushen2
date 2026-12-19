/* 巡星使 —— 紫微墟小怪：巡了千年星夜的人，如今巡的是一座空城。 */
this.inherits(MONSTER);
this.set({
    name: "巡星使", gender: 1, score: 8,
    desc: "一位身量修长的星官，身披一件缀满银钉的旧袍，袍上银钉的排布与夜空一一对应，只是缺了几粒，露出几处扎眼的暗孔。他一手提着一盏不亮的旧灯笼，一手托着一面巴掌大的铜盘，盘上密布细孔，像一张揉皱的星图。他走得极慢，每一步都抬头看一眼天，再看一眼铜盘，仿佛在核对什么。"
});
WORLD.XZ.monster(this, 2700, "normal");
this.skill_map(["force", 2700], ["parry", 2660], ["throwing", 2660], ["taiwei_zuowang_jing", 2700, "force"], ["wanxiang_xingluo_qi", 2700, "throwing"], ["buzhou_yutian_jue", 2700, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        WORLD.XZ.debuff(target, "xz_xunxing_luo", "星落", 5000, { fy_per: -12 }, "星落：铜盘上的一粒星钉打到身上，护体一松");
        target.send_room("<hiy>巡星使托着铜盘的五指一弹，盘中一粒银钉破空打来，正钉在$N肩头，力道沉得惊人。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/ziwei_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/ziwei/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#zhoutian_chanxing_suo", min: 1, max: 1, odds: 170 },
    { obj: "book/book#tunxu_shijie_jue", min: 1, max: 1, odds: 120 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
