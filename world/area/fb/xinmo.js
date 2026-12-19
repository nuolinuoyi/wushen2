/* 副本 12：问天崖·心魔劫（突破，950–1000） */
this.inherits(AREA);
this.set({
    id: "xinmo", name: "问天崖·心魔劫", first: "xinmo/wentianya", is_copy: true, is_show: true,
    is_diffi: false, unlock_index: 10, next_unlock: 12, expend: 10, exp: 25000000, pot: 25000000, score: 100, room_path: "xinmo/", ss_title: "问心",
    desc: "问天崖上的劫云终年不散。修行人走到此境，修为已成，唯有本心未验。踏进云里，你会在崖上看见自己的影子——它比你先一步站在那儿，手里拎着和你一样的兵刃，眼神却比你更明白你想要什么。问天者，先问心。",
    drops: ["book/book#taiwei_wenxin_pian", "book/book#jiuyou_shitian", "book/book#qingming_wentian_jian",
        "eq/xinmo/jian", "eq/xinmo/yi", "eq/xinmo/xue", "eq/xinmo/huan",
        "res/daoxin", "res/xuhe", "st/xuanjing", "st/wudaoshi", "st/yuanjing"]
});
this.map = [
    { n: "问天崖", id: "xinmo/wentianya", p: [0, 2], exits: ["n"] },
    { n: "心镜台", id: "xinmo/xinjingtai", p: [0, 1], exits: ["n", "s"] },
    { n: "劫云顶", id: "xinmo/jieyunding", p: [0, 0] }
];
