/* 副本 v0.5：天律台（4800–5000） */
this.inherits(AREA);
this.set({
    id: "tianlv", name: "天律台", first: "tianlv/lvmen", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 125000000000, pot: 125000000000, score: 100, room_path: "tianlv/", ss_title: "合道",
    desc: "忘言再往前，灰白褪尽，脚下忽然踏上了实地的青石。抬头处是一座极高的台，台有四十九级，每一级都刻满条文，条文不是劝人向善的经，也不是告示，而是一条一条冷冰冰的「当如何、不当如何」——像是这一方天地未开之前，就先替它写好的规矩。台上悬着一杆极长的秤，秤钩空着，秤砣垂着，不偏不倚；台顶的天是清明的，清明得近乎苛刻，连一缕不该有的云都没有。这就是天律台：凡到此处的，先不问强弱，只问合不合规矩；而要从此处过去，便要问一问——这规矩，是谁定的。",
    drops: ["book/book#tianlv_feigui", "book/book#xuanlv_duanzui_qiang", "book/book#taishang_buzheng_jing", "book/book#dayan_hedao_gun", "book/book#tianxian_suo", "eq/tianlv/chi", "eq/tianlv/yi", "eq/tianlv/xue", "eq/tianlv/huan", "res/tianlv_jin", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "律门", id: "tianlv/lvmen", p: [0, 3], exits: ["n"] },
    { n: "悬律廊", id: "tianlv/xuanlvlang", p: [0, 2], exits: ["n", "s"] },
    { n: "问律阶", id: "tianlv/wenlvjie", p: [0, 1], exits: ["n", "s"] },
    { n: "合道心", id: "tianlv/hedaoxin", p: [0, 0], exits: [] }
];
