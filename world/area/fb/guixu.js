/* 副本 v0.4：归墟（3800–4000） */
this.inherits(AREA);
this.set({
    id: "guixu", name: "归墟", first: "guixu/xukou", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 29000000000, pot: 29000000000, score: 100, room_path: "guixu/", ss_title: "归真",
    desc: "弱水走到尽头，便没有尽头了。万水所归之处，也是万虚所归之处：这里没有上下，没有天地，只有一口缓缓转着的大涡，涡壁上挂满了一盏一盏的旧灯，灯不亮，也不灭，只在涡风里轻轻摇。每一盏灯下都坐着一个人——都是从前的渡虚者、御虚者、走到终点的行者，他们把自己留在了这里，不悲不喜，像在等一句谁也说不出口的话。涡心最低处，坐着归墟主寂；她没有问你从哪里来，也没有问你要到哪里去，只把手里那盏将熄的灯往你面前递了递：走到这里的人，都得把自己的名字交出来，才算归了真。",
    drops: ["book/book#xuanji_yuheng_zhu", "book/book#bahuang_kouque_shou", "book/book#fenqiong_guanri_qiang", "book/book#futian_xidi_suo", "book/book#kunlun_zhenque_jue", "eq/guixu/deng", "eq/guixu/yi", "eq/guixu/xue", "eq/guixu/huan", "res/guixu_ying", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "墟口", id: "guixu/xukou", p: [0, 3], exits: ["n"] },
    { n: "倒悬川", id: "guixu/daoxuanchuan", p: [0, 2], exits: ["n", "s"] },
    { n: "万灯廊", id: "guixu/wandenglang", p: [0, 1], exits: ["n", "s"] },
    { n: "归墟心", id: "guixu/guixuxin", p: [0, 0], exits: [] }
];
