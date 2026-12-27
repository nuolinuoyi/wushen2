/* 副本 v0.5：长夜（4450–4600） */
this.inherits(AREA);
this.set({
    id: "changye", name: "长夜", first: "changye/genglou", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 75000000000, pot: 75000000000, score: 100, room_path: "changye/", ss_title: "待旦",
    desc: "汗青心的文字刻到尽头，洞壁合拢，眼前忽然出现一条街。街没有白天，也没有第二个时辰——天幕像一块被谁按下来的黑绸，低低罩在屋脊上，绸面上不见一颗星，只有极远处隐约一点将亮未亮的光，像有人在天外举着一盏灯，举了很久，迟迟没有放下。街上没有行人，只有一盏一盏已经熄了的灯，灯座里积着厚厚的蜡泪。远处传来一声极沉的更鼓，一下，两下……你数到第十八下，以为该停了，第十九下却还在落。",
    drops: ["book/book#tunye_shideng_jue", "book/book#shouye_zhangeng_dao", "eq/changye/zhang", "eq/changye/yi", "eq/changye/xue", "eq/changye/huan", "res/changye_zhu", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "更鼓楼", id: "changye/genglou", p: [0, 3], exits: ["n"] },
    { n: "无晓街", id: "changye/wuxiaojie", p: [0, 2], exits: ["n", "s"] },
    { n: "烛龙祠", id: "changye/zhulongci", p: [0, 1], exits: ["n", "s"] },
    { n: "长夜心", id: "changye/changyexin", p: [0, 0], exits: [] }
];
