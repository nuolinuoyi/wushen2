/* 纸人偶 —— 荒祠狐火小怪：朱砂点腮的纸扎人。 */
this.inherits(MONSTER);
this.set({
    name: "纸人偶", gender: 1, score: 10,
    desc: "一具半人高的纸扎人偶，白纸糊的脸，朱砂点的腮，身上穿着一件纸剪的红袄。它的关节处用细竹篾撑着，走起路来一扭一扭，纸衣沙沙地响。它的嘴角用墨描着一个固定的笑，看久了会觉得那笑在慢慢加深。"
});
WORLD.XZ.monster(this, 240, "normal");
this.skill_map(["bite", 240], ["parry", 210], ["sword", 240], ["qingming_jianlan", 240, "sword"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && sh > 0 && !this.zhi_done) {
        this.zhi_done = true;
        this.send_room("<hiy>纸人偶白纸糊的脸被撕开一道口子，露出的却不是竹篾——里面塞满了写满符字的黄纸！</hiy>");
        WORLD.XZ.buff(this, "zhifu_guard", "符纸护身", 6000, { diff_sh: 25 }, "纸人偶以符纸层层裹身：受到的伤害减免 25%");
    }
};
this.set_drop(
    { obj: "res/huhuo_dengxin", min: 1, max: 2, odds: 2200 },
    { obj: "eq/huci/yi", min: 1, max: 1, odds: 420 },
    { obj: "book/book#fuling_suofa", min: 1, max: 1, odds: 220 }
);
