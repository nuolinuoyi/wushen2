/* 副本 v0.7：白露汀（6300–6450） */
this.inherits(AREA);
this.set({
    id: "bailu", name: "白露汀", first: "bailu/ludukou", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 1120000000000, pot: 1120000000000, score: 100, room_path: "bailu/", ss_title: "白露",
    desc: "空桑林的树影往前走，青丝一点点化开，脚下渐渐湿了，湿成一片望不到边的浅水汀。汀上长满一人高的芦苇，芦叶宽而薄，叶面上永远挂着水珠，日头升得再高也晒不干。汀里的水不深，只没过脚踝，水色是极淡的青，底下铺着细白的卵石，每一粒卵石上都像蒙着层薄霜。清晨的雾极重，雾里隐约听见有人踩着水走，走得很慢，踩出一圈一圈的涟漪；等你循着声走过去，人又不见了，只剩下一丛芦叶轻轻晃着，叶尖上一颗露珠正好滴下来，滴在额头上，凉得人一激灵。",
    drops: ["book/book#bailu_chuanlin_qiang", "book/book#bailu_zhandao", "book/book#chenglu_jianxin_jing", "eq/bailu/dao", "eq/bailu/yi", "eq/bailu/xue", "eq/bailu/huan", "res/bailu_zhu", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "芦渡口", id: "bailu/ludukou", p: [0, 3], exits: ["n"] },
    { n: "沾露滩", id: "bailu/zhanlutan", p: [0, 2], exits: ["n", "s"] },
    { n: "穿林径", id: "bailu/chuanlinjing", p: [0, 1], exits: ["n", "s"] },
    { n: "白露心", id: "bailu/bailuxin", p: [0, 0], exits: [] }
];
