/* 烛龙祠祝 —— 长夜小怪：守着祠里那根长烛的祠祝，添了一辈子油，却总怕哪一夜忘了添。 */
this.inherits(MONSTER);
this.set({
    name: "烛龙祠祝", gender: 2, score: 7,
    desc: "一个穿素色旧袍的祠祝，袖口被烛泪烫满了细小的白点。她守在殿心那根巨烛旁，手里托着一只铜油盏，走一步，油盏里的灯油便晃一下，映得她半张脸忽明忽暗。她添油添得极慢，一勺一勺，添完了退后半步，对着那点豆大的烛火端详许久，直到确信它还立得住，才肯再添下一勺。见人入殿，她也不拦，只把油盏往怀中收了收，低声道：「灯只此一盏。你若要借火，可要想好了，借了是要还的。」"
});
WORLD.XZ.monster(this, 4580, "normal");
this.skill_map(["force", 4580], ["parry", 4545], ["staff", 4545], ["taishang_buzheng_jing", 4570, "parry"], ["duanbo_dinglang_qiang", 4570, "staff"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_zhulong_yu", name: "烛泪", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被滚烫的烛泪溅到，护身劲气一滞：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>烛龙祠祝袖一抖，铜油盏里一点滚烫的烛泪溅出来，正落在$N手背上，烫得$N护身劲气一滞。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/changye_zhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/changye/zhang", min: 1, max: 1, odds: 150 },
    { obj: "book/book#shouye_zhangeng_dao", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
