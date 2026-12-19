/* 副本 7：玄丘墨魇（620–760） */
this.inherits(AREA);
this.set({
    id: "moyan", name: "玄丘墨魇", first: "moyan/cangshuyi", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 10000000, pot: 10000000, score: 100, room_path: "moyan/", ss_title: "涤墨",
    desc: "玄丘书院藏书阁的底层封着一间禁室，里面堆的都是历代山长从墟潮旧城里带回来的残卷。残卷上的字不是墨写的，是执念凝的。日子久了，那些字从纸上爬了下来，汇成一方墨海。如今每到子时，阁中自有翻书声——只是那书，并没有人在翻。",
    drops: ["book/book#wanjuan_shubi", "book/book#jiuyou_wuying_shen", "book/book#wanhua_guiyuan_qi",
        "eq/moyan/zhen", "eq/moyan/yi", "eq/moyan/xue", "eq/moyan/huan",
        "res/mopo", "res/canjian_hunjing", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "藏书阁一层", id: "moyan/cangshuyi", p: [0, 2], exits: ["n"] },
    { n: "藏书阁二层", id: "moyan/cangshuer", p: [0, 1], exits: ["n", "s"] },
    { n: "墨海", id: "moyan/mohai", p: [0, 0] }
];
