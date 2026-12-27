/* 副本 v0.6：无衣关（5150–5300） */
this.inherits(AREA);
this.set({
    id: "wuyiguan", name: "无衣关", first: "wuyiguan/guanlou", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 215000000000, pot: 215000000000, score: 100, room_path: "wuyiguan/", ss_title: "同袍",
    desc: "长庚渡过了河，天光便一点点回来了，回来的却不是晴光，是风沙里那种发黄的浑光。远处横着一道关，关墙不是砖砌的，也不是石垒的，墙缝里密密嵌着甲片、断矛、磨平了字的木牌，还有半截半截看不出原样的衣袍，被风沙糊在墙上，硬得像铁。关楼上的旗早就褪成了土色，旗杆却被谁用麻绳一圈圈缠紧了，风再大也倒不下去。关门前坐着几个晒甲的人，见你走近，有人抬起头，声音被风沙磨得又粗又哑：「往前去？先看看你身上这件衣，够不够暖。」",
    drops: ["book/book#tongze_jue", "book/book#tongpao_dao", "eq/wuyiguan/dao", "eq/wuyiguan/yi", "eq/wuyiguan/xue", "eq/wuyiguan/huan", "res/wuyi_sha", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "关楼", id: "wuyiguan/guanlou", p: [0, 3], exits: ["n"] },
    { n: "骨垒", id: "wuyiguan/gulei", p: [0, 2], exits: ["n", "s"] },
    { n: "同袍营", id: "wuyiguan/tongpaoying", p: [0, 1], exits: ["n", "s"] },
    { n: "无衣心", id: "wuyiguan/wuyixin", p: [0, 0], exits: [] }
];