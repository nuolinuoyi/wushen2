/* 副本 v0.7：星烬原（6000–6150） */
this.inherits(AREA);
this.set({
    id: "xingjin", name: "星烬原", first: "xingjin/yujinpo", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 690000000000, pot: 690000000000, score: 100, room_path: "xingjin/", ss_title: "拾烬",
    desc: "问鼎台的大鼎天光散尽之后，鼎底竟露出一道缝，缝那头不是云，是一整片望不到边的黑原。原上没有天，也没有月，只有一层极细的灰落下来，落地不化，踩上去软软的，像踩在旧纸灰上。地上散着无数点暗红的火星，有的明着，有的已经熄了；熄了的那些凑近了看，是一小撮撮没烧尽的纸屑，纸屑上还留着半行字，看不清写的什么，一碰便碎。原上风很大，风里没有声音，却有一种被火烤过很多年的干燥气味。据说每一颗坠下的星，落到这里都要烧上很久；烧到最后，剩下的那一点，叫星烬。",
    drops: ["book/book#shijin_jue", "book/book#huijin_bu", "eq/xingjin/zhen", "eq/xingjin/yi", "eq/xingjin/xue", "eq/xingjin/huan", "res/xingjin_sha", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "余烬坡", id: "xingjin/yujinpo", p: [0, 3], exits: ["n"] },
    { n: "冷星原", id: "xingjin/lengxingyuan", p: [0, 2], exits: ["n", "s"] },
    { n: "拾烬台", id: "xingjin/shijintai", p: [0, 1], exits: ["n", "s"] },
    { n: "星烬心", id: "xingjin/xingjinxin", p: [0, 0], exits: [] }
];
