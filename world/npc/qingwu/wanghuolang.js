/* 王货郎 —— 青芜老街的杂货摊主。 */
this.inherits(NPC);
this.set({
    name: "王货郎", title: "青芜货郎", gender: 1, age: 40, per: 20, score: 10,
    desc: "青芜老街的街心支着一副担子，担子两头是两只旧木箱，箱盖上铺着一块褪色的蓝布。王货郎守着他的摊子乐呵呵地吆喝，嗓子不尖，却带股让人愿意停下来听的劲儿。他卖的东西杂乱得很，可你要问他有没有货真价实的好东西，他笑嘻嘻地掀开箱角：「您自己看，都是我跑商时从观云渡捎来的实在货。」"
});
this.set_goods(
    "drug/huixue", "drug/huixue", "drug/huiqi", "cash/saodang", "cash/saodang",
    "st/xuanjing", "res/qingzhu_xin", "res/chenmu"
);
