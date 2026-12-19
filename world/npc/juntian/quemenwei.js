/* 阙门卫 —— 钧天阙小怪：守了半扇阙门不知多少年的石甲卫，只认旧朝的宫律口令。 */
this.inherits(MONSTER);
this.set({
    name: "阙门卫", gender: 1, score: 6,
    desc: "一个披着石甲的武士，甲片是整块青石凿成的，甲缝里嵌着干涸的旧漆。他的脸罩在半张石面里，露出一双并不浑浊的眼睛，一眨不眨地盯着阙门外那条来路。他手里的长戟斜斜拄着地，戟尖上缠着半截褪色的红缨；你每走近一步，他便把戟往地上一顿，整座阙门都随之一响，像是在问：「宫律第几条？」"
});
WORLD.XZ.monster(this, 3480, "normal");
this.skill_map(["force", 3480], ["parry", 3440], ["staff", 3440], ["kouguan_shouye_jue", 3470, "parry"], ["duanbo_dinglang_qiang", 3460, "staff"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_quemen_zhen", name: "戟镇", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被长戟稳稳压住，身法一沉：闪避下降", prop: { ds_per: -12 } });
        target.send_room("<hiy>阙门卫把长戟横过来一压，戟杆沉得像整根石梁，压得$N脚下在玉阶上滑出半步。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wushe_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/juntian/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#kouzhong_yangqi_pian", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
