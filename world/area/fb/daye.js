/* 副本 v0.5：大冶（4150–4300） */
this.inherits(AREA);
this.set({
    id: "daye", name: "大冶", first: "daye/fengxiang", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 48000000000, pot: 48000000000, score: 100, room_path: "daye/", ss_title: "锻骨",
    desc: "天元局散场之后，你顺着棋枰边缘那道划痕一直走，走到尽头是一道向下的风。风从地底来，先是凉的，越走越热，最后热得人睁不开眼——那是一整座山腹里烧着的一口老炉。炉身早已辨不出年份，只看得见炉壁上密密麻麻全是锤痕，一层叠着一层，像是几千年来所有走过这里的人，都曾把一件东西丢进炉里，又把另一件东西取出来。炉膛正中烧着一点不计年月的大火，火光里坐着一个人，赤着上身，手中一柄锤起起落落，敲的却不是什么兵器——那一声一声，听起来像是在敲一面骨头。",
    drops: ["book/book#tianxin_shoulu_jue", "book/book#bailian_cuifeng_qiang", "eq/daye/jian", "eq/daye/yi", "eq/daye/xue", "eq/daye/huan", "res/chixin_tie", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "风箱廊", id: "daye/fengxiang", p: [0, 3], exits: ["n"] },
    { n: "炉渣坡", id: "daye/luzha", p: [0, 2], exits: ["n", "s"] },
    { n: "赤心膛", id: "daye/chixintang", p: [0, 1], exits: ["n", "s"] },
    { n: "大冶心", id: "daye/dayexin", p: [0, 0], exits: [] }
];
