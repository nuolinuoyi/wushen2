/* 水蛇妖 —— 湫水沉舟小怪：水中游蛇成精。 */
this.inherits(MONSTER);
this.set({
    name: "水蛇妖", gender: 1, score: 8,
    desc: "一条通体青黑的大蛇，粗如海碗口，蛇鳞上沁着一层滑腻的水光。它的颈侧生着一对半透明的鳍，鳍一扇动，身体便贴着水面滑出老远。信子探出来时，舌尖分叉的地方竟带着一点暗红，像是在馋什么。"
});
WORLD.XZ.monster(this, 130, "normal");
this.skill_map(["bite", 130], ["dodge", 110], ["sword", 130], ["qingming_jianjue", 130, "sword"]);
this.set_drop(
    { obj: "res/chenmu", min: 1, max: 2, odds: 2600 },
    { obj: "eq/chenzhou/xue", min: 1, max: 1, odds: 450 },
    { obj: "book/book#duanyue_daofa", min: 1, max: 1, odds: 220 }
);
