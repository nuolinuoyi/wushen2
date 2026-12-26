/* 副本 v0.6：照胆台（5300–5450） */
this.inherits(AREA);
this.set({
    id: "zhaodan", name: "照胆台", first: "zhaodan/jingmen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 270000000000, pot: 270000000000, score: 100, room_path: "zhaodan/", ss_title: "照胆",
    desc: "出无衣关往东，风沙渐止，脚下换成了一片平得没有一丝起伏的灰白石板，石板一直铺到天边，天也是灰白的，天地之间竟找不出一条分界线来。走不多远，前头横着一道高门，门不是石砌的，是一面竖起来的巨大铜镜，镜面圆融，照得见人，也照得见人身后的路；可你站在门前细看，镜里那个自己，身后竟是空的。门上没有匾，只在上沿嵌着一枚小小的铜字：「照胆」。人说这面镜子不照皮囊，只照胆；心里有什么不敢让人看见的，往镜前一站，便藏不住了。",
    drops: ["book/book#zhaodan_jianxin_jing", "book/book#zhaodan_suo", "eq/zhaodan/suo", "eq/zhaodan/yi", "eq/zhaodan/xue", "eq/zhaodan/huan", "res/zhaodan_guang", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "镜门", id: "zhaodan/jingmen", p: [0, 3], exits: ["n"] },
    { n: "照影廊", id: "zhaodan/zhaoyinglang", p: [0, 2], exits: ["n", "s"] },
    { n: "洗心池", id: "zhaodan/xixinchi", p: [0, 1], exits: ["n", "s"] },
    { n: "照胆心", id: "zhaodan/zhaodanxin", p: [0, 0], exits: [] }
];