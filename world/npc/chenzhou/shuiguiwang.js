/* 沉舟水鬼王 —— 湫水沉舟首领：溺水印记叠 3 层后引爆；半血召水鬼；每歇手时「潮涌」让人忙乱。 */
this.inherits(MONSTER);
this.set({
    name: "沉舟水鬼王", gender: 1, score: 30,
    desc: "祭坛正中立着一个比寻常水鬼高出一头的影子，身上披的蓑衣早烂成一条条的，露出一身青黑发亮的皮肉。他的脖颈上勒着一截断缆，缆绳的另一头还系着一只青铜船铃，一动便叮地轻响。他没有眼珠，两只眼窝里盛着满满的水，水面微微地晃。他那面空着的石盆，此刻正一滴一滴地盛着什么。"
});
WORLD.XZ.monster(this, 160, "boss");
this.skill_map(["bite", 160], ["parry", 150], ["force", 150], ["sword", 160], ["qingming_jianjue", 160, "sword"], ["qingming_tuna", 150, "force"]);
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    if (sh > 0 && Math.random() < 0.45) {
        let n = WORLD.XZ.mark(target, "nishui", "溺水", 5, "溺水印记：每层使气息窒闷；叠满3层会被潮涌引爆");
        target.send_room("<hic>$N的肩头被水鬼王按了一掌，胸口沁出一片冰凉的水痕（溺水 " + n + " 层）。</hic>", this);
        if (n >= 3) {
            target.remove_status("nishui", true);
            let d = Math.round(this.gj * 1.6);
            target.send_room("<hir>三股寒水在$N胸口轰然炸开！——潮涌！</hir>", this);
            target.damage2(d, this);
            target.add_status({ id: "chao_yong", name: "潮涌", duration: 2500, is_busy: true, downside: true, no_diff: true, desc: "被倒灌的寒水冲得一口气接不上来，动弹不得" });
            WORLD.COMBAT.killCheck(this, target);
        }
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    if (!this.half_done && this.hp <= this.max_hp * 0.5) {
        this.half_done = true;
        this.send_room("<hiy>沉舟水鬼王仰头长啸，祭坛的积水中浮起两具湿淋淋的影子——它唤来了水鬼！</hiy>");
        const env = this.environment;
        if (env) {
            for (let i = 0; i < 2; i++) {
                NPC.CREATE("npc/chenzhou/nimin", env, function (o) { o.score = 0; o.max_hp = o.hp = Math.round(o.max_hp * 1.6); });
            }
        }
    }
};
this.set_drop(
    { obj: "res/chenmu", min: 3, max: 4, odds: 10000 },
    { obj: "eq/chenzhou/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/chenzhou/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/chenzhou/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#liushuang_shisanjian", min: 1, max: 1, odds: 700 },
    { obj: "book/book#duanyue_daofa", min: 1, max: 1, odds: 700 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 }
);
