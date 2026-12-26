/* 镇洞石魁 —— 赤梧试炼洞首领：石甲减伤（被破甲类绝招打破）；熔岩喷发（全场持续伤害）。 */
this.inherits(MONSTER);
this.set({
    name: "镇洞石魁", gender: 1, score: 28,
    desc: "熔岩河的对岸立着一尊一丈来高的石魁，肩宽如碾盘，一拳砸下去能把铁砧砸成一个饼。它的胸口嵌着一块老大的赤铜牌，牌上刻着一个「炼」字。几百年来，它就这么守着这一炉火，谁进来烤火，它就砸谁。"
});
WORLD.XZ.monster(this, 400, "boss");
this.skill_map(["bite", 400], ["parry", 360], ["force", 350], ["blade", 400], ["duanyue_liedao", 400, "blade"], ["chiwu_liantijue", 360, "force"]);
this.lava_t = 0;
this.armor = function () {
    WORLD.XZ.buff(this, "zhenyao_armor", "石甲", 60000, { diff_sh: 35 }, "镇洞石魁的石甲：所受伤害减免 35%，须以破甲类绝招方可击碎");
};
this.on_begin_fight = function (target, type) {
    this.armor();
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    if (this.query_status("zhenyao_armor") > 0 && from && from.query_status && from.query_status("armor_break") > 0) {
        this.remove_status("zhenyao_armor", true);
        this.send_room("<hig>石甲被破甲的劲力击中，龟裂开来，哗啦啦落了一地碎石！</hig>", from);
        WORLD.XZ.mark(this, "zhendong_po", "石破", 3, "石甲已破：受到的伤害提高");
    }
    if (!this.poisoned && this.hp <= this.max_hp * 0.6) {
        this.poisoned = true;
        this.send_room("<hir>石魁脚下的熔岩河忽然沸腾起来，一股股热浪翻涌而出——熔岩喷发！</hir>");
        const env = this.environment;
        const dmg = Math.round(this.gj * 0.55);
        this.add_status({
            id: "lava_erupt", name: "熔岩喷发", duration: 4800, duration_count: 4, no_diff: true, downside: true,
            desc: "熔岩喷发期间每息对所有在场者造成灼烧",
            on_interval: function (me2, n) {
                if (!env) return;
                for (let it of env.items.slice()) {
                    if (it.is_player && it.hp > 0) {
                        it.send_room("<hir>熔岩从石缝里喷涌而出，灼浪吞没了$N！</hir>");
                        it.damage2(dmg, me2);
                        WORLD.COMBAT.killCheck(me2, it);
                    }
                }
            }
        });
    }
};
this.set_drop(
    { obj: "res/chitong_jing", min: 3, max: 4, odds: 10000 },
    { obj: "eq/shiliandong/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/shiliandong/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/shiliandong/huan", min: 1, max: 1, odds: 1300 },
    { obj: "book/book#duanyue_liedao", min: 1, max: 1, odds: 700 },
    { obj: "book/book#bengyue_zhang", min: 1, max: 1, odds: 700 },
    { obj: "book/book#canyue_kuaidao", min: 1, max: 1, odds: 600 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 },
    { obj: "wen/pozhao", min: 1, max: 1, odds: 1200 }
);
