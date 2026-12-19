/* 副本 v0.4：墟海（3000–3150） */
this.inherits(AREA);
this.set({
    id: "xuhai", name: "墟海", first: "xuhai/luocha", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 6300000000, pot: 6300000000, score: 100, room_path: "xuhai/", ss_title: "泛槎",
    desc: "渡虚台的影子落在脚下，再往前一步，便踏进了这片没有水的海。灰白色的虚潮一层层推涌，却不发出一点水声，只把历代渡虚者遗落的星槎残骸推来推去——有的只剩半截龙骨，有的还连着舵，船身上积的灰厚得能种出草来。这里没有岸，也没有渡口，想往前走，只能学着那些沉船的主人，把心放平了，当作自己还坐在一叶槎上。海心站着一个人，披着蓑，却没有船；他在这里漂了不知多少年，只等一个肯不带船就下水的人。",
    drops: ["book/book#zoubi_linyuan_bu", "book/book#kouguan_shouye_jue", "eq/xuhai/pai", "eq/xuhai/yi", "eq/xuhai/xue", "eq/xuhai/huan", "res/xuchao_jing", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "落槎滩", id: "xuhai/luocha", p: [0, 3], exits: ["n"] },
    { n: "碎槎廊", id: "xuhai/suicha", p: [0, 2], exits: ["n", "s"] },
    { n: "虚潮眼", id: "xuhai/xuchaoyan", p: [0, 1], exits: ["n", "s"] },
    { n: "无岸洲", id: "xuhai/wuanzhou", p: [0, 0], exits: [] }
];
