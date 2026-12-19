/* 三首妖蛟 —— 锁妖塔首领（前身）：三颗头各护一处弱点，须逐一击破；三头皆破后引出镇塔妖王。 */
this.inherits(MONSTER);
this.set({
    name: "三首妖蛟", gender: 1, score: 14,
    desc: "塔顶那团被铁链锁着的东西终于抬起了头——它生着三颗脑袋。左边那颗覆着青鳞，闭目养神；右边那颗鳞色赤红，信子吞吐不休；正中那颗最大，额生独角，一双竖瞳冷冷地俯视着石台。三条脖子共着一具身躯，铁链穿过它们交会的肩胛，每挣一下，整座塔都跟着晃。"
});
WORLD.XZ.monster(this, 780, "boss");
this.skill_map(["bite", 780], ["parry", 740], ["dodge", 740], ["force", 720], ["staff", 780], ["lieyun_chuanxiao", 780, "staff"], ["sword", 780], ["qingming_wentian_jian", 780, "sword"], ["jiuyou_shitian", 780, "bite"], ["taiwei_zuowang_jing", 720, "force"]);
this.heads = { qing: 1, chi: 1, zhong: 1 };
this.on_begin_fight = function () {
    this.send_room("<hiz>三首妖蛟的三颗头同时转了过来：青首主守，赤首主攻，中首主势——击破每一颗头，它的攻势就会弱一分！</hiz>");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    let broken = (this.heads.qing ? 0 : 1) + (this.heads.chi ? 0 : 1) + (this.heads.zhong ? 0 : 1);
    let ratio = this.hp / this.max_hp;
    if (this.heads.qing && ratio <= 0.78) {
        this.heads.qing = 0;
        this.remove_status("qing_tou", true);
        this.send_room("<hig>青首被一击斩中要害，垂落下来，覆满青鳞的脖颈软软地搭在铁链上！</hig>", from);
    }
    if (this.heads.chi && ratio <= 0.55) {
        this.heads.chi = 0;
        this.remove_status("chi_tou", true);
        this.send_room("<hig>赤首发出一声凄厉的嘶鸣，鳞片四散飞溅，那颗头无力地歪向一侧！</hig>", from);
    }
    if (this.heads.zhong && ratio <= 0.3) {
        this.heads.zhong = 0;
        this.send_room("<hir>中首的独角「咔」地折断，三颗头颅一齐垂落——妖蛟的身躯在铁链下剧烈抽搐，随即彻底不动了。可它身后的阴影里，铁链尽头的那个东西，正缓缓站起身来……</hir>", from);
    }
};
this.on_die = function (killer) {
    const env = this.environment;
    if (env && !this.spawned_boss) {
        this.spawned_boss = true;
        this.call_out(function () {
            if (env && env.items) {
                env.send_room("<hio>铁链尽头的阴影轰然炸开，一道擎天的黑影自塔顶的破洞垂落下来——镇塔妖王现身了！</hio>");
                NPC.CREATE("npc/suoyaota/taowang", env, function (o) { o.score = 0; });
            }
        }, 1200);
    }
};
this.set_drop(
    { obj: "res/zhenya_suolian", min: 2, max: 3, odds: 10000 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 },
    { obj: "book/book#shuangtian_jimie_jian", min: 1, max: 1, odds: 250 }
);
