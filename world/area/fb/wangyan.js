/* 副本 v0.5：忘言（4600–4800） */
this.inherits(AREA);
this.set({
    id: "wangyan", name: "忘言", first: "wangyan/shimen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 94000000000, pot: 94000000000, score: 100, room_path: "wangyan/", ss_title: "忘言",
    desc: "长夜里那一点烛火终究没有灭。你循着它走了很久，走到一处极静的地方——静得能听见自己的念头，一声一声，像水滴落在石上。这里没有天，没有夜，只有一片不分光暗的灰白。灰白里立着一道石门，门楣无字，门槛无尘，门内是一条望不到底的长廊，廊里坐着许多人，人人都在读经，却听不见一句诵声。有人说，这一处是人间所有「说不出口的话」最后落成的地方：话到嘴边咽了回去，咽得久了，便凝成了石头，石头也被磨圆了，磨得再没有棱角，也再没有一个字。",
    drops: ["book/book#dangtou_banghe_gun", "book/book#nianhua_yixiao_zhang", "eq/wangyan/bang", "eq/wangyan/yi", "eq/wangyan/xue", "eq/wangyan/huan", "res/wuzi_shi", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "石门", id: "wangyan/shimen", p: [0, 3], exits: ["n"] },
    { n: "读经廊", id: "wangyan/dujinglang", p: [0, 2], exits: ["n", "s"] },
    { n: "止水台", id: "wangyan/zhishuitai", p: [0, 1], exits: ["n", "s"] },
    { n: "忘言心", id: "wangyan/wangyanxin", p: [0, 0], exits: [] }
];
