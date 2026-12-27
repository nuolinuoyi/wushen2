/* 副本 v0.3：渡虚台（2800–3000） */
this.inherits(AREA);
this.set({
    id: "duxu", name: "渡虚台", first: "duxu/yinqiao", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 4600000000, pot: 4600000000, score: 100, room_path: "duxu/", ss_title: "渡虚",
    desc: "从紫微墟的尽头抬眼望，云海之上悬着一座极薄的石台，台下无柱无根，台边也无栏无阶，只有一道细细的影子桥从云里垂下来接人上去。台上别无他物，只立着一面古老的石壁，壁上无字，密密麻麻全是浅浅的坑，像谁把掌纹一道一道按进石头里，一直按到自己再也按不动为止。台中央坐着一个背影，坐得很直，像是已经等了很久——等你走上去，替他把这方台子接过去。",
    drops: ["book/book#taichu_dingzhu_gun", "book/book#lingxu_wuying_bu", "book/book#jiejin_fentian_dao", "book/book#taiyi_guixu_yin", "eq/duxu/jian", "eq/duxu/yi", "eq/duxu/xue", "eq/duxu/huan", "res/xukong_shi", "st/xuanjing", "st/wudaoshi", "st/yuanjing"]
});
this.map = [
    { n: "接引桥", id: "duxu/yinqiao", p: [0, 3], exits: ["n"] },
    { n: "悬空廊", id: "duxu/xulang", p: [0, 2], exits: ["n", "s"] },
    { n: "照心镜", id: "duxu/jingtai", p: [0, 1], exits: ["n", "s"] },
    { n: "渡虚台", id: "duxu/duxutai", p: [0, 0], exits: [] }
];
