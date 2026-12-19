/* 潮下客 —— 墟海小怪：站在碎槎廊上守着一截旧船板的人，问他等谁，他只说等潮退。 */
this.inherits(MONSTER);
this.set({
    name: "潮下客", gender: 1, score: 7,
    desc: "一个精瘦的中年人，赤着脚站在栈板上，裤脚卷到膝盖以上，小腿上全是年深日久的灰白潮渍。他怀里抱着一块小板，板上用炭条画着一道一道的横线，像是每天都在数潮水的次数，数到最近几道，横线开始歪了。你走近时他头也不抬，只把小板往怀里收了收，低声道：「潮要退了，潮一退，船就该回来了。」"
});
WORLD.XZ.monster(this, 3060, "normal");
this.skill_map(["force", 3060], ["blade", 3030], ["parry", 3030], ["duanyue_liedao", 3050, "blade"], ["kouguan_shouye_jue", 3050, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_chaoxiake_zhi", name: "潮渍", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被潮渍溅了一身，出手发沉：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>潮下客一板拍来，板上的炭灰和潮渍糊了$N一手，黏腻得连兵刃都快握不稳。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xuchao_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xuhai/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#kouguan_shouye_jue", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
