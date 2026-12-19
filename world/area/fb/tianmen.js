/* 副本 v0.3：天门渡（2000–2150） */
this.inherits(AREA);
this.set({
    id: "tianmen", name: "天门渡", first: "tianmen/dukou", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 900000000, pot: 900000000, score: 100, room_path: "tianmen/", ss_title: "渡津",
    desc: "渡虚关外横着一条望不见对岸的大河，河水不急不慢地往东淌。河上没有桥，也没有舟，只有一道用旧栈桥木板和浮冰拼成的「渡」，每日里随着水势涨落半尺。渡口立着一块一人高的石碑，碑上只有三个字：「问清楚」。老辈人说，河心那位摆渡人从不撑篙，只问你一句：你要去哪里——答得出的，渡过去；答不出的，就留在渡口，替下一班人当一根系缆的木桩。",
    drops: ["book/book#qingyuan_shouxin_jue", "book/book#tiaoyue_fenyun_qiang", "eq/tianmen/ji", "eq/tianmen/yi", "eq/tianmen/xue", "eq/tianmen/huan", "res/yudu_mu", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "渡口旧碑", id: "tianmen/dukou", p: [0, 3], exits: ["n"] },
    { n: "断栈桥", id: "tianmen/zhanqiao", p: [0, 2], exits: ["n", "s"] },
    { n: "河心渡", id: "tianmen/hexi", p: [0, 1], exits: ["n", "s"] },
    { n: "彼岸台", id: "tianmen/biuan", p: [0, 0], exits: [] }
];
