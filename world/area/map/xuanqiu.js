/* 玄丘书院 —— 青瓦白墙，藏书万卷。 */
this.inherits(FAMILY_AREA);
this.set({
    id: "xuanqiu",
    name: "玄丘书院",
    desc: "玄丘书院依山起阁，白墙黛瓦。书院的钟声一起，中庭的梧桐叶就要落三片。藏书阁里藏的不是经史子集，而是历代山长从墟潮旧城带回的手札与器图。",
    sp: "格物致知，重器诀、格御与遁身，以巧制力",
    first: "xuanqiu/shuyuanmen",
    is_area: true,
    index: 1,
    room_path: "xuanqiu/",
    family: "XUANQIU"
});
this.map = [
    { n: "书院门", id: "xuanqiu/shuyuanmen", p: [0, 2], exits: ["n"] },
    { n: "中庭", id: "xuanqiu/zhongting", p: [0, 1], exits: ["n", "s", "e", "w"] },
    { n: "藏书阁", id: "xuanqiu/cangshuge", p: [1, 1] },
    { n: "山长室", id: "xuanqiu/shanzhangshi", p: [0, 0] },
    { n: "器阁", id: "xuanqiu/qige", p: [-1, 1] }
];
