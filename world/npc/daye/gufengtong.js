/* 鼓风童 —— 大冶小怪：替老炉拉了三百年风箱的孩子，个子没长，力气却越拉越大。 */
this.inherits(MONSTER);
this.set({
    name: "鼓风童", gender: 1, score: 6,
    desc: "一个光着膀子的小童，个头只到大人腰际，两只胳膊却粗得不相称，手背上全是拉风箱磨出的厚茧。他踩在一只小木凳上，双手攥着风箱拉杆，一下一下，不紧不慢，拉得极有准头；每拉一下，石廊里便涌过一阵热风。听见脚步声，他也不停手，只偏过头来，露出一张被热气烘得通红的小脸：「你来啦？再等一等，这一炉还没到火候呢。」"
});
WORLD.XZ.monster(this, 4190, "normal");
this.skill_map(["force", 4190], ["dodge", 4155], ["unarmed", 4155], ["chunfeng_huayu_zhang", 4180, "unarmed"], ["zoubi_linyuan_bu", 4180, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_gufeng_re", name: "鼓风", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被热风一灌，气息乱了：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>鼓风童腮帮子一鼓，一口气吹过来，那口气烫得像从风箱口喷出的热风，$N被吹得胸口一闷。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/chixin_tie", min: 1, max: 2, odds: 2400 },
    { obj: "eq/daye/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#tianxin_shoulu_jue", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
