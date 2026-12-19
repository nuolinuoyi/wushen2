/* 日下乌 —— 扶桑小怪：在日头底下晒了几百年的老鸦，一身黑羽被晒得发亮，叫声像刀刮铁。 */
this.inherits(MONSTER);
this.set({
    name: "日下乌", gender: 1, score: 7,
    desc: "一头大得异乎寻常的老鸦，站在黑沙滩边的礁石上，一身羽毛黑得发亮，边缘却被日头晒成了一圈暗金。它的喙又长又直，微微张着，里面像含着一小簇不肯熄灭的火。它不急着飞，只是歪头看你，忽而发出一声短促的啼叫，那声音刮在人耳膜上，像有人拿刀背贴着脸颊轻轻拖过去。它扑翅飞起时，黑影掠过沙滩，竟有一瞬比日头还惹眼。"
});
WORLD.XZ.monster(this, 3350, "normal");
this.skill_map(["force", 3350], ["blade", 3310], ["parry", 3310], ["zhaoye_fenguang_dao", 3340, "blade"], ["kouguan_shouye_jue", 3330, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_rixiawu_guai", name: "鸦噪", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被那一声啼叫刮得心神不宁：命中下降", prop: { mz_per: -15 } });
        target.send_room("<hiy>日下乌一声尖啼，一翅扫过$N面门，翅膀边缘那圈暗金竟像刀刃一样割了过来。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/fusang_zhi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/fusang/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#zhaoye_fenguang_dao", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
