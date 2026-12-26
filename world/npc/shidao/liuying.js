/* 试道碑·流影碑 —— 道影·踏影人（身法·器）。镜花水月：闪避极高；每闪开一击便借势回敬一记，并乱你耳目。 */
this.inherits(MONSTER);
this.set({
    name: "道影·踏影人", gender: 0, score: 0,
    desc: "碑影里的人没有正形，像一片被风扯斜的薄影，始终偏在你视线的边缘。你定睛去看时，他脚下的影子却先一步转了半个身位——仿佛站在这里的从来不是他，而是那团影子。"
});
WORLD.XZ.monster(this, 300, "normal");

this.init_trial = function (lv) {
    this.trial_id = "liuying";
    this.trial_lv = lv = Math.max(1, lv || 300);
    this.score = 0;
    this.yingfan_at = 0;
    WORLD.XZ.monster(this, lv, "normal", { hp_mul: 4.2, gj_mul: 1.05, ds_mul: 1.55 });
    this.skills = {};
    this.skill_map(
        ["force", lv], ["parry", lv], ["dodge", lv], ["throwing", lv],
        ["wuxiang_youying", lv, "dodge"], ["wanhua_guiyuan_qi", lv, "throwing"],
        ["taiwei_zuowang_jing", lv, "force"], ["xuanqiu_buer_yu", lv, "parry"]
    );
    this.recount();
    WORLD.XZ.buff(this, "xz_sd_jinghua", "镜花", 999999, { ds_per: 40, mz_per: 10 }, "镜花：水月照人，真假难辨——闪避 +40%、命中 +10%");
    this.hp = this.max_hp; this.mp = this.max_mp;
    this.send_room("<hir>碑面那团斜影忽然直起身来，踏影人朝你踏出一步——你没听见脚步声，只听见自己的心跳漏了一拍。</hir>");
};

/* 闪开你一击（combat.js 的 on_dodged 钩子）：借势回敬 0.85×攻（6 秒内至多一次），并留「影乱」 */
this.on_dodged = function (attacker, par) {
    const target = attacker;
    if (!target || target.hp <= 0) return;
    const now = Date.now();
    if (this.yingfan_at && now - this.yingfan_at < 6000) return;
    this.yingfan_at = now;
    target.send_room("<hir>踏影人足尖一点，身子贴着你兵刃的锋口滑过去，回手一掌按向你后心——「借影」！</hir>", this);
    target.damage2(Math.round(this.gj * 0.85), this);
    WORLD.COMBAT.killCheck(this, target);
    if (target.hp > 0) WORLD.XZ.debuff(target, "xz_sd_yingluan", "影乱", 6000, { mz_per: -8 }, "影乱：满眼都是重影，命中 -8%");
};

this.on_die = function (killer) {
    WORLD.SHIDAO && WORLD.SHIDAO.finish(this, killer);
};