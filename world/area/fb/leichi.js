/* 副本 v0.3：古雷池（2300–2450） */
this.inherits(AREA);
this.set({
    id: "leichi", name: "古雷池", first: "leichi/chian", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 1900000000, pot: 1900000000, score: 100, room_path: "leichi/", ss_title: "司雷",
    desc: "古时候修行者渡劫选在雷池，因为这里的雷最直，不绕弯子。池水黑沉如铁，终年不冻，也不流；池心立着一柄断旗，旗面早就烂了，铁旗杆却被雷火淬成了一种深深的红。池面上空终年横着一层紫云，云不涨也不散，云里偶尔滚过一声闷响，池水就跟着颤上一颤，像是有什么极重的东西，还在云里慢慢翻身。",
    drops: ["book/book#taiqing_ningxi_jing", "book/book#chuanxiao_lieyun_shou", "eq/leichi/chui", "eq/leichi/yi", "eq/leichi/xue", "eq/leichi/huan", "res/leizhu", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "雷池岸", id: "leichi/chian", p: [0, 3], exits: ["n"] },
    { n: "铁堤", id: "leichi/tiedi", p: [0, 2], exits: ["n", "s"] },
    { n: "池心", id: "leichi/chixin", p: [0, 1], exits: ["n", "s"] },
    { n: "雷眼", id: "leichi/leiyan", p: [0, 0], exits: [] }
];
