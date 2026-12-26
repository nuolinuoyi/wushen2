/* 竹魅母 —— 雾吞竹林首领：每挨三击便唤出一只竹叶妖，半数气血时披上「竹甲」减伤。 */
this.inherits(MONSTER);
this.set({
    name: "竹魅母", gender: 2, score: 44,
    desc: "竹窟深处盘着一株人形的东西。她的身躯是一根被掏空了的老竹，竹节间垂下一缕缕灰白的须根，发似的披在肩上。面孔的位置是一团缓缓转动的白雾，雾里隐约浮着两张嘴唇，一张启着，一张抿着。她的一只手搭在洞壁上，手指是最细的竹枝，一动，满窟的竹叶便一齐沙沙作响。"
});
WORLD.XZ.monster(this, 70, "boss");
this.skill_map(["bite", 70], ["dodge", 60], ["parry", 60], ["force", 60], ["sword", 70], ["qingming_jianjue", 70, "sword"], ["qingming_tuna", 60, "force"]);
this.hit_count = 0;
this.summon = function (n) {
    if (!this.environment) return;
    let alive = 0;
    for (let it of this.environment.items) {
        if (it.is_monster && it.hp > 0 && it.name === "竹叶妖") alive++;
    }
    if (alive >= 2) return;
    this.send_room("<hig>竹魅母掩唇轻哼，洞壁上的竹叶纷纷脱落，在雾里叠成了一只竹叶妖！</hig>");
    NPC.CREATE("npc/zhulin/zhuyeyao", this.environment, function (o) { o.score = 0; });
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    this.hit_count++;
    if (this.hit_count % 3 === 0) this.summon();
    if (!this.armor_open && this.hp <= this.max_hp * 0.5) {
        this.armor_open = true;
        this.send_room("<hiy>竹魅母发出一声尖啸，周身老竹皮层层翻起，结成一副密不透风的【竹甲】！</hiy>");
        WORLD.XZ.buff(this, "zhumu_armor", "竹甲", 30000, { diff_sh: 30 }, "竹魅母的护身竹甲：受到的伤害减免 30%");
    }
};
this.on_die = function (killer) {
    if (this.environment) {
        this.send_room("<hig>竹魅母身躯里的那团白雾骤然散尽，雾散之处只剩一截空竹，竹节里滚出一枚凉生生的青竹心。</hig>");
    }
};
this.set_drop(
    { obj: "res/qingzhu_xin", min: 2, max: 3, odds: 10000 },
    { obj: "eq/zhulin/jian", min: 1, max: 1, odds: 1400 },
    { obj: "eq/zhulin/yi", min: 1, max: 1, odds: 1400 },
    { obj: "book/book#qingming_jianjue", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 800 },
    { obj: "wen/kongque", min: 1, max: 1, odds: 1200 }
);
