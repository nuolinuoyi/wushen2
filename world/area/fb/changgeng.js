/* 副本 v0.6：长庚渡（5000–5150） */
this.inherits(AREA);
this.set({
    id: "changgeng", name: "长庚渡", first: "changgeng/xingdukou", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 170000000000, pot: 170000000000, score: 100, room_path: "changgeng/", ss_title: "乘星",
    desc: "天律台的青石阶走到尽头，到头却不是岸，而是一片望不到边的夜。夜里有水声，水面上浮着碎星，星星不是映在水里，是沉在水底，被浪一推，便慢悠悠地翻个身。水边停着一条旧渡船，船身乌黑，船头刻着一颗已经磨平了角的星纹；岸上立着一块木牌，牌上只有两个字：「长庚」。有人说，天上一颗星落下来，就是一个人走完了他这一程；也有人说，那盏西天边最亮的星从来不落，只是渡人，渡够了便自己沉下去歇一歇。要往九垓深处去的人，都得先在这里过河。",
    drops: ["book/book#changgeng_zhui", "book/book#xingcha_duhai_bu", "eq/changgeng/zhen", "eq/changgeng/yi", "eq/changgeng/xue", "eq/changgeng/huan", "res/changgeng_xing", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "星渡口", id: "changgeng/xingdukou", p: [0, 3], exits: ["n"] },
    { n: "沉星滩", id: "changgeng/chenxingtan", p: [0, 2], exits: ["n", "s"] },
    { n: "长庚舟", id: "changgeng/changgengzhou", p: [0, 1], exits: ["n", "s"] },
    { n: "长庚心", id: "changgeng/changgengxin", p: [0, 0], exits: [] }
];