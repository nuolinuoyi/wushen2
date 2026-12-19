/* 副本 v0.5：汗青（4300–4450） */
this.inherits(AREA);
this.set({
    id: "hanqing", name: "汗青", first: "hanqing/mochi", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 60000000000, pot: 60000000000, score: 100, room_path: "hanqing/", ss_title: "纪年",
    desc: "从大冶出来，热浪退尽，眼前忽然一黑，接着鼻端便闻见一股极古老的气味——是墨，是竹简，是几十年几百年不见天日的旧纸。这里是一座埋在时间底下的藏书洞。洞壁上用刀刻满了字，一层压一层，新字刻在旧字上头，旧字又刻在更旧的字上；洞底是一口漆黑的墨池，墨面平得像一面镜子，照不出人，只照得出字。有人说，人间所有写到一半就被丢下的故事，最后都会被谁一车一车运到这里来，泡进这口池子里；泡软了，捞出来，摊在竹简上晒干，文字便渗进简里，再也洗不掉。",
    drops: ["book/book#chunqiu_bixiao_zhang", "book/book#weibian_sanjue_suo", "eq/hanqing/dao", "eq/hanqing/yi", "eq/hanqing/xue", "eq/hanqing/huan", "res/shanyu_jian", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "墨池", id: "hanqing/mochi", p: [0, 3], exits: ["n"] },
    { n: "简廊", id: "hanqing/jianlang", p: [0, 2], exits: ["n", "s"] },
    { n: "断简林", id: "hanqing/duanjianlin", p: [0, 1], exits: ["n", "s"] },
    { n: "汗青心", id: "hanqing/hanqingxin", p: [0, 0], exits: [] }
];
