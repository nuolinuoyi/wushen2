/* 副本 v0.4：昆吾山（3150–3300） */
this.inherits(AREA);
this.set({
    id: "kunwu", name: "昆吾山", first: "kunwu/tongjie", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 8600000000, pot: 8600000000, score: 100, room_path: "kunwu/", ss_title: "开炉",
    desc: "墟海的尽头浮起一座铜青色的大山，山体像是被谁用整块铜浇出来的，石纹里嵌着细密的金线，日头一照便整座山发亮。山里从来不下雨，只落铜屑；山道上走着走着，头顶就会簌簌落下一层青金色的细粉，落在肩上沉甸甸的。满山插着半成的剑胚，炉火一万年没有熄过，守炉的老匠人把自己也添进了炉膛里，如今山便是他，他便是山。山门上刻着四个字：「入山者，先受一炉火。」",
    drops: ["book/book#zhezhu_xianyu_biao", "book/book#duanbo_dinglang_qiang", "eq/kunwu/chui", "eq/kunwu/yi", "eq/kunwu/xue", "eq/kunwu/huan", "res/kunwu_tong", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "铜阶山门", id: "kunwu/tongjie", p: [0, 3], exits: ["n"] },
    { n: "废炉坪", id: "kunwu/feilu", p: [0, 2], exits: ["n", "s"] },
    { n: "剑胚林", id: "kunwu/peilin", p: [0, 1], exits: ["n", "s"] },
    { n: "炉心", id: "kunwu/luxin", p: [0, 0], exits: [] }
];
