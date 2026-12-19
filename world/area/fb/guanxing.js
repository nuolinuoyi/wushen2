/* 副本 16：白露观星台（1450–1600） */
this.inherits(AREA);
this.set({
    id: "guanxing", name: "白露观星台", first: "guanxing/yuntai", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 255000000, pot: 255000000, score: 100, room_path: "guanxing/", ss_title: "观星",
    desc: "玄都内城最高处是一座观星台，台高九丈九，旧朝司天监世代守在这里，替天子看了三百年的天。城陷那夜星象大乱，监正抱着那面巨大的青铜星图从台上跳了下去，星图却留在了原地——图上三百六十五处星位，从此夜夜少一颗。守台的人说星子不是掉了，是被台上那位星官一颗颗摘下来收进了袖子里；你要拿回星图，就得先问问他袖子里还装不装得下。",
    drops: ["book/book#wanxiang_xingluo_qi", "book/book#tingxue_xijian_jue",
        "eq/guanxing/zhen", "eq/guanxing/yi", "eq/guanxing/xue", "eq/guanxing/huan",
        "res/xingsha", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "观星云台", id: "guanxing/yuntai", p: [0, 3], exits: ["n"] },
    { n: "璇玑台", id: "guanxing/xuanjitai", p: [0, 2], exits: ["n", "s"] },
    { n: "残星图", id: "guanxing/xingtu", p: [0, 1], exits: ["n", "s"] },
    { n: "观星顶", id: "guanxing/ding", p: [0, 0] }
];
