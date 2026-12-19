/* 黑帆水匪 —— 黑帆水寨小怪：海上讨生活的人。 */
this.inherits(MONSTER);
this.set({
    name: "黑帆水匪", gender: 1, score: 8,
    desc: "一个赤着上身的粗壮汉子，腰间围着浸了海水的红布，背上刺着一条黑帆的刺青。他手里提着一柄缺了口的鬼头刀，刀身上凝着干涸的盐渍，嘴角斜斜地咬着一根海草，看人的眼神像是掂量一船货。"
});
WORLD.XZ.monster(this, 470, "normal");
this.skill_map(["bite", 470], ["parry", 440], ["blade", 470], ["duanyue_liedao", 470, "blade"]);
this.set_drop(
    { obj: "res/haichen_tie", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 240 },
    { obj: "book/book#xuanqiu_qijue", min: 1, max: 1, odds: 160 }
);
