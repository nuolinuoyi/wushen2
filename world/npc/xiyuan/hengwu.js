/* 司药女官·蘅芜 —— 西苑荒圃首领：药雾（群体 DoT）、苦藤酿（半血自愈）、药引（蚀骨）。 */
this.inherits(MONSTER);
this.set({
    name: "司药女官·蘅芜", gender: 2, score: 38,
    desc: "药王台上站着一位宫装女子，衣袂还是几十年前的款式，颜色却被药汁浸成了温润的黛青。她一手托着只青瓷小碗，一手捏着银匙，正低头搅着碗里的汤药，搅得不紧不慢。听见你的脚步声，她并不抬头，只把碗往案上一搁：「来得正好。这一炉药还差一味药引——人到了，火候也就到了。」"
});
WORLD.XZ.monster(this, 1270, "boss");
this.skill_map(["force", 1270], ["unarmed", 1240], ["dodge", 1240], ["taiwei_qingxin", 1270, "force"], ["chunfeng_huayu_zhang", 1270, "unarmed"], ["hantian_zhang", 1270, "unarmed"], ["talin_xunfeng_bu", 1240, "dodge"]);
this.on_begin_fight = function () {
    const env = this.environment;
    this.add_status({
        id: "xz_yaowu", name: "药雾", duration: 5000, duration_count: 99, no_diff: true, downside: true,
        desc: "蘅芜的药庐里终年弥漫着药雾：每 5 秒令在场者受一段毒性伤害",
        on_interval: function (me2) {
            if (!env || me2.hp <= 0) return;
            for (let it of env.items.slice()) {
                if (it.is_player && it.hp > 0) {
                    it.damage2(Math.round(me2.gj * 0.32), me2);
                    it.send_room("<hig>药庐里的雾气无孔不入，$N只觉鼻腔里一股甜腻的苦，胸口像压了块湿棉。</hig>");
                    WORLD.COMBAT.killCheck(me2, it);
                }
            }
        }
    });
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.yinzhuang && this.hp <= this.max_hp * 0.55) {
        this.yinzhuang = true;
        this.send_room("<hio>蘅芜退后半步，端起那只青瓷小碗一饮而尽，苍白的脸颊上重新浮起两团病态的红——「苦藤酿，一剂续三年。」</hio>");
        WORLD.XZ.buff(this, "xz_kutengniang", "苦藤酿", 999999, { gj_per: 20, diff_sh_per: 12 }, "苦藤酿：攻守俱增，减伤+12%");
        WORLD.COMBAT.heal(this, Math.round(this.max_hp * 0.18));
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.yao_n = (this.yao_n || 0) + 1;
    if (this.yao_n % 3 === 0) {
        WORLD.XZ.debuff(target, "xz_yaoyin", "药引", 8000, { fy_per: -15, gj_per: -10 }, "药引入体：防御-15%、攻击-10%");
        target.send_room("<hir>蘅芜指尖一弹，一滴药汁没入$N眉心，$N只觉四肢像泡进了药酒里，一阵阵发软发沉。</hir>", this);
    }
};
this.set_drop(
    { obj: "res/kuteng", min: 3, max: 5, odds: 10000 },
    { obj: "eq/xiyuan/suo", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xiyuan/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xiyuan/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/xiyuan/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#chunfeng_huayu_zhang", min: 1, max: 1, odds: 900 },
    { obj: "book/book#liuxing_zhuiyue_zhen", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 2, max: 3, odds: 10000 },
    { obj: "st/xuanjing", min: 80, max: 110, odds: 4000 }
);
