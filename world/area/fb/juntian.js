/* 副本 v0.4：钧天阙（3450–3600） */
this.inherits(AREA);
this.set({
    id: "juntian", name: "钧天阙", first: "juntian/quemen", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 15500000000, pot: 15500000000, score: 100, room_path: "juntian/", ss_title: "朝阙",
    desc: "云层之上，九重残阙自半空里垂下来，阙门半开，朱漆剥落处露出底下一层铅灰。这是旧时司天之乐所在的地方：乐正早已不在，编钟却还按着从前的谱子在响，响一声，阙门前的玉阶便亮一级；响错一个音，便有一记看不见的槌从空里落下。钧天阙从不闭门，也从不留客，能走进去的都能走，走不出来的，便留在阶上替下一班朝阙的人听谱。阙心悬着一口无射大钟，钟下坐着一个人，自称阙主无音——他说这谱子错了千年，他一直在等一个能听出哪里错的人。",
    drops: ["book/book#kouzhong_yangqi_pian", "book/book#qianxing_yinchao_suo", "eq/juntian/zhong", "eq/juntian/yi", "eq/juntian/xue", "eq/juntian/huan", "res/wushe_tong", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "阙门", id: "juntian/quemen", p: [0, 3], exits: ["n"] },
    { n: "九阶梯", id: "juntian/jiujieti", p: [0, 2], exits: ["n", "s"] },
    { n: "无声殿", id: "juntian/wushengdian", p: [0, 1], exits: ["n", "s"] },
    { n: "钧天心", id: "juntian/juntianxin", p: [0, 0], exits: [] }
];
