/* 试道碑·不周碑 —— 道影·负碑客（守·重兵）。负山不周：减伤、护体、反震；每挨满五击举碑一砸，压得人直不起腰。 */
this.inherits(MONSTER);
this.set({
    name: "道影·负碑客", gender: 1, score: 0,
    desc: "这人背着一块缺了角的石碑，碑比他的肩还宽，麻绳在锁骨上勒出两道深沟。他不看你的兵器，也不看你的脸，只把肩头的碑往上颠了颠，像挑夫在估一担柴的分量。"
});
WORLD.XZ.monster(this, 300, "normal");

this.init_trial = function (lv) {
    this.trial_id = "buzhou";
    this.trial_lv = lv = Math.max(1, lv || 300);
    this.score = 0;
    this.fushan_n = 0;
    WORLD.XZ.monster(this, lv, "normal", { hp_mul: 7.5, gj_mul: 0.95, fy_mul: 1.4 });
    this.skills = {};
    this.skill_map(
        ["force", lv], ["parry", lv], ["dodge", lv], ["club", lv],
        ["baoyi_wending_jing", lv, "force"], ["buzhou_yutian_jue", lv, "parry"],
        ["dinghai_hunyuan_gun", lv, "club"], ["zoubi_linyuan_bu", lv, "dodge"]
    );
    this.recount();
    WORLD.XZ.buff(this, "xz_sd_fushan", "负山", 999999, { diff_sh_per: 18, fy_per: 20, zj_per: 25 }, "负山：肩上那半块碑压着，减伤 +18%、防御 +20%、招架 +25%，并反震所受伤害的 15%");
    this.set_temp("reflect", { pct: 0.15 }, 999999);
    this.hp = this.max_hp; this.mp = this.max_mp;
    this.send_room("<hir>负碑客把肩上的残碑往地上一顿，石屑簌簌而落，碑面上一个深陷的手印正对着你。</hir>");
};

/* 每挨满 5 击：举碑一砸（1.3×攻），并挂「碑压」 */
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh || !from) return;
    this.fushan_n = (this.fushan_n || 0) + 1;
    if (this.fushan_n % 5 === 0 && from.hp > 0) {
        from.send_room("<hir>负碑客肩头一沉，把背上那半块残碑连根拔起，照着$N当头砸下——「举碑」！</hir>");
        from.damage2(Math.round(this.gj * 1.3), this);
        WORLD.COMBAT.killCheck(this, from);
        if (from.hp > 0) WORLD.XZ.debuff(from, "xz_sd_beiya", "碑压", 8000, { fy_per: -12 }, "碑压：肩头像压了块碑，防御 -12%");
    }
};

this.on_die = function (killer) {
    WORLD.SHIDAO && WORLD.SHIDAO.finish(this, killer);
};