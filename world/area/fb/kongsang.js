/* 副本 v0.7：空桑林（6150–6300） */
this.inherits(AREA);
this.set({
    id: "kongsang", name: "空桑林", first: "kongsang/kongsangkou", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 880000000000, pot: 880000000000, score: 100, room_path: "kongsang/", ss_title: "空桑",
    desc: "星烬原走到东头，灰渐渐少了，地上开始有了树影。树影很稀，稀得连不成片，可每棵树都极高，高得望不到顶；按说这样的林子该有叶子，可这里一棵树上也看不见一片叶，枝桠却还青着、还活着，每年照旧抽新芽，抽出来又落回去，落成地上一层青绿的碎屑。林子里很静，静得能听见一种极细极轻的「沙沙」声，像有无数根丝在风里互相摩挲。老话说，上古有树名空桑，生于空处，不靠土也不靠叶，光凭一口气就能活；走进这片林子的人才信，原来「空」也能活得这样茂盛。",
    drops: ["book/book#kongzhi_zhang", "book/book#kongsang_jian", "book/book#kongsang_yinsi_jing", "eq/kongsang/jian", "eq/kongsang/yi", "eq/kongsang/xue", "eq/kongsang/huan", "res/kongsang_si", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "空桑口", id: "kongsang/kongsangkou", p: [0, 3], exits: ["n"] },
    { n: "蚕眠径", id: "kongsang/canmianjing", p: [0, 2], exits: ["n", "s"] },
    { n: "三宿坡", id: "kongsang/sansupo", p: [0, 1], exits: ["n", "s"] },
    { n: "空桑心", id: "kongsang/kongsangxin", p: [0, 0], exits: [] }
];
