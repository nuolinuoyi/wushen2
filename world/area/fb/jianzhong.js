/* 副本 6：玉京剑冢（520–680） */
this.inherits(AREA);
this.set({
    id: "jianzhong", name: "玉京剑冢", first: "jianzhong/rukou", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 8000000, pot: 8000000, score: 100, room_path: "jianzhong/", ss_title: "剑心",
    desc: "太微观后山有一片剑冢，葬的不是人，是剑。太微观立派九百年来，每一位执剑弟子临终前都会把自己的剑亲手埋进这里。剑是通灵的物件，主人走了，剑意却没散。如今剑冢深处，有一缕不知活了多少年的残灵，正把千万柄剑的执念一点一点收拢起来。",
    drops: ["book/book#taiwei_qingming_jing", "book/book#xuanqiu_buer_yu", "book/book#xuanqiu_qingluan_dun", "book/book#chiwu_duanyue_zhenjie",
        "eq/jianzhong/jian", "eq/jianzhong/yi", "eq/jianzhong/xue", "eq/jianzhong/huan",
        "res/canjian_hunjing", "res/haichen_tie", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "剑冢入口", id: "jianzhong/rukou", p: [0, 3], exits: ["n"] },
    { n: "断剑林", id: "jianzhong/duanjianlin", p: [0, 2], exits: ["n", "s"] },
    { n: "剑心台", id: "jianzhong/jianxintai", p: [0, 1], exits: ["n", "s"] },
    { n: "葬剑窟", id: "jianzhong/zangjianku", p: [0, 0] }
];
