/* 副本 v0.4：扶桑（3300–3450） */
this.inherits(AREA);
this.set({
    id: "fusang", name: "扶桑", first: "fusang/donghai", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 11500000000, pot: 11500000000, score: 100, room_path: "fusang/", ss_title: "晞发",
    desc: "极东之地没有山，只有一株树。树干粗得百人合抱不过来，树根扎在海里，树冠烧在云上——那是一棵从中间烧了起来的扶桑，火焰顺着枝杈往四下里流，却从不烧断任何一根枝条；每一个清晨，日头便从它最高的那根枝桠间慢慢探出脸来。海是黑的，日头一照便碎成一海的金鳞；栖在枝上的鸟儿以光为食，羽色被喂得通红。人走到树下，会觉得从头到脚都被什么照着、烤着、晒着——老辈人说，走到这里的行者要在日头底下「晞发」：把一身从前的事都晒干了、晒透了，才背得动日头往后走。",
    drops: ["book/book#caiyun_tingyu_jian", "book/book#zhaoye_fenguang_dao", "eq/fusang/zhi", "eq/fusang/yi", "eq/fusang/xue", "eq/fusang/huan", "res/fusang_zhi", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "东海崖", id: "fusang/donghai", p: [0, 3], exits: ["n"] },
    { n: "日下滩", id: "fusang/rixia", p: [0, 2], exits: ["n", "s"] },
    { n: "扶桑枝", id: "fusang/sangzhi", p: [0, 1], exits: ["n", "s"] },
    { n: "晞发顶", id: "fusang/xifading", p: [0, 0], exits: [] }
];
