/* 无面朝臣·阙 —— 玉阙崩阶首领：朝仪减伤；摘面（无面之怒）；叩首。（不会召唤，不占 score 之外的额度） */
this.inherits(MONSTER);
this.set({
    name: "无面朝臣·阙", gender: 1, score: 38,
    desc: "丹陛之上没有龙椅，只有一张旧朝的漆案，案后站着一个人。他穿着合身的朝服，双手托着一卷空白的奏折，抬起头来时——你终于看清了那张脸：平平整整，像一块还没落笔的玉版。他开口，声音从四面八方一起来：「新来的？今日的朝，你既上了阶，便替本官把这本折子念完罢。」"
});
WORLD.XZ.monster(this, 1090, "boss");
this.skill_map(["force", 1090], ["parry", 1060], ["dodge", 1060], ["unarmed", 1090], ["taiwei_qingxin", 1090, "force"], ["qingming_jianlan", 1090, "parry"], ["hantian_zhang", 1090, "unarmed"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_chaoyi", "朝仪", 999999, { diff_sh: 20 }, "朝仪森严：阙端坐朝堂，所受伤害减免 20%");
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.kou_n = (this.kou_n || 0) + 1;
    if (this.kou_n % 3 === 0) {
        target.add_status({ id: "xz_koushou", name: "叩首", duration: 1500, is_busy: true, downside: true, no_diff: true, override: 2, desc: "被朝仪压得俯下身去：一时抬起不头来", start_msg: "$n只觉一股看不见的朝仪压在后颈上，不由自主地矮了半截。" });
        WORLD.XZ.debuff(target, "xz_koushou2", "俯首", 6000, { fy_per: -10, zj_per: -10 }, "俯首：防御-10%、招架-10%");
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.jiemian && this.hp <= this.max_hp * 0.6) {
        this.jiemian = true;
        this.remove_status("xz_chaoyi", true);
        this.send_room("<hio>无面朝臣抬起手，在自己的脸前虚虚一揭，那块空白的玉版像被撕开一角——底下的东西没有颜色，也没有形状，只有一股陈年的怨气扑面涌出。「朝……早该散了！」</hio>");
        WORLD.XZ.buff(this, "xz_wumian", "无面之怒", 999999, { gj_per: 30, gjsd_per: 20 }, "无面之怒：攻击+30%，普攻速度+20%");
    }
};
this.set_drop(
    { obj: "res/yuqi", min: 3, max: 5, odds: 10000 },
    { obj: "eq/yujie/qiang", min: 1, max: 1, odds: 1600 },
    { obj: "eq/yujie/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/yujie/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/yujie/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#liuguang_yinxi_jue", min: 1, max: 1, odds: 900 },
    { obj: "book/book#talin_xunfeng_bu", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 2, max: 2, odds: 10000 },
    { obj: "st/xuanjing", min: 60, max: 90, odds: 4000 },
    { obj: "wen/dingchang", min: 1, max: 1, odds: 1000 }
);
