/* 副本 4：赤梧试炼洞（300–440） */
this.inherits(AREA);
this.set({
    id: "shiliandong", name: "赤梧试炼洞", first: "shiliandong/dongmen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 3200000, pot: 3200000, score: 100, room_path: "shiliandong/", ss_title: "试炼者",
    desc: "赤梧山后山的那口石洞，原本是开山祖师炼第一炉赤铜的地方。地火把整座洞窟烤得滚烫，洞里的石头吸了几百年的火气，竟渐渐长出了手脚。山规说得明白：能进洞里走一遭再出来的，才配叫赤梧弟子。",
    drops: ["book/book#duanyue_liedao", "book/book#bengyue_zhang", "book/book#canyue_kuaidao",
        "eq/shiliandong/dao", "eq/shiliandong/yi", "eq/shiliandong/xue", "eq/shiliandong/huan",
        "res/chitong_jing", "res/huhuo_dengxin", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "洞门", id: "shiliandong/dongmen", p: [0, 3], exits: ["n"] },
    { n: "试剑坪", id: "shiliandong/shijianping", p: [0, 2], exits: ["n", "s"] },
    { n: "熔岩窟", id: "shiliandong/rongyanku", p: [0, 1], exits: ["n", "s"] },
    { n: "试炼台", id: "shiliandong/shiliantai", p: [0, 0] }
];
