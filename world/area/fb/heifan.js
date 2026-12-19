/* 副本 5：黑帆水寨（420–560） */
this.inherits(AREA);
this.set({
    id: "heifan", name: "黑帆水寨", first: "heifan/zhaimen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 5500000, pot: 5500000, score: 100, room_path: "heifan/", ss_title: "平波",
    desc: "东陆海面有一伙挂着黑帆的水匪，打劫商船无数，官府的围剿船进了他们的水域就再没出来过。他们把据点修在一座礁岛上，木桩扎进海底，寨门日夜有弩手把守。有人说首领莫鲸从前是个正经船主，只因一船人被海寇害死在鲛人海沟，他挑起了一面黑帆，从此再也放不下。",
    drops: ["book/book#lieyun_chuanxiao", "book/book#zhenyue_fumogun", "book/book#xuanqiu_qijue", "book/book#liushuang_jianzhen",
        "eq/heifan/qiang", "eq/heifan/yi", "eq/heifan/xue", "eq/heifan/huan",
        "res/haichen_tie", "res/chitong_jing", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "寨门", id: "heifan/zhaimen", p: [0, 3], exits: ["n"] },
    { n: "栈桥", id: "heifan/zhanqiao", p: [0, 2], exits: ["n", "s"] },
    { n: "聚义厅", id: "heifan/juyiting", p: [0, 1], exits: ["n", "s"] },
    { n: "旗舰", id: "heifan/qijian", p: [0, 0] }
];
