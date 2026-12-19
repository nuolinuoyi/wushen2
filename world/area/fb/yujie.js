/* 副本 13：玉阙崩阶（1000–1150） */
this.inherits(AREA);
this.set({
    id: "yujie", name: "玉阙崩阶", first: "yujie/changmen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 45000000, pot: 45000000, score: 100, room_path: "yujie/", ss_title: "踏阙",
    desc: "玄都内城的顶，原是三百六十级白玉阶。旧朝天子每日卯时踏着它上朝，阶下文武俯首，阶上晨露未干。城陷那夜玉阶从中折断，下半截埋进了土里，上半截却悬在原地不肯落——仿佛还有人要踩着它走上去。玉阶上的守俑至今仍按着当年的班次站列，朝堂里那位没有脸的朝臣，还在一遍遍替谁上着那场没散完的朝。",
    drops: ["book/book#liuguang_yinxi_jue", "book/book#talin_xunfeng_bu",
        "eq/yujie/qiang", "eq/yujie/yi", "eq/yujie/xue", "eq/yujie/huan",
        "res/yuqi", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "阙门", id: "yujie/changmen", p: [0, 3], exits: ["n"] },
    { n: "沉露廊", id: "yujie/chenlu", p: [0, 2], exits: ["n", "s"] },
    { n: "无字朝堂", id: "yujie/chaotang", p: [0, 1], exits: ["n", "s"] },
    { n: "丹陛之上", id: "yujie/danxi", p: [0, 0] }
];
