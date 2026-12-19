/* 剑卫 —— 玉京剑冢小怪：历代执剑弟子留下的剑意守卫。 */
this.inherits(MONSTER);
this.set({
    name: "剑卫", gender: 1, score: 8,
    desc: "一道白袍虚影，衣袂在无风的剑林里微微拂动。他手中那柄剑通体通透，像是用一层薄霜凝成的。他站得极直，面朝着剑林深处，仿佛在守一个早已无人来换的岗。"
});
WORLD.XZ.monster(this, 580, "normal");
this.skill_map(["bite", 580], ["parry", 550], ["force", 550], ["sword", 580], ["liushuang_shisanjian", 580, "sword"], ["taiwei_qingxin", 550, "force"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && this.query_status("sword_field_guard") <= 0 && Math.random() < 0.3) {
        WORLD.XZ.buff(this, "sword_field_guard", "霜剑守御", 6000, { ds_per: 15, zj_per: 15 }, "剑卫的霜剑凝出一层薄霜：躲闪与招架提高 15%");
    }
};
this.set_drop(
    { obj: "res/canjian_hunjing", min: 2, max: 2, odds: 2600 },
    { obj: "eq/jianzhong/huan", min: 1, max: 1, odds: 450 },
    { obj: "book/book#qingming_jianlan", min: 1, max: 1, odds: 160 }
);
