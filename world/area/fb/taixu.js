/* 副本 v0.7：太虚阙（6800–7000，组队副本） */
this.inherits(AREA);
this.set({
    id: "taixu", name: "太虚阙", first: "taixu/quemen", is_copy: true, is_show: true,
    is_diffi: true, is_multi: true, expend: 10, exp: 2320000000000, pot: 2320000000000, score: 100, room_path: "taixu/", ss_title: "太虚",
    desc: "无何乡空井的井底，忽然透出一线极亮的光。那不是井底该有的东西；顺着光往下落，落着落着，脚下一实，落在了一整片汉白玉铺的台阶上。阶很长，一层一层往上，阶面光洁得能照出人影，照出来的人影却总比你慢半拍。台阶尽头立着一座阙，阙楼极高，高得没入一片什么也没有的天里；阙上没有匾，没有字，也没有门扇，只有一道空荡荡的门洞，门洞里透出来的光不冷不暖，落在身上像什么也没落。四下没有城，没有墙，只有阙，和一地散落的断碑；碑上的字都被磨光了，靠得近了，能听见风从头上的空处穿过来，声音极轻，像很多扇门同时被推开。",
    drops: ["book/book#taixu_baoyi_jing", "book/book#taixu_yijian_jing", "book/book#dayan_wuliang_gun", "book/book#tianxian_wuji_suo", "eq/taixu/gun", "eq/taixu/yi", "eq/taixu/xue", "eq/taixu/huan", "res/taixu_jing", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "阙门", id: "taixu/quemen", p: [0, 3], exits: ["n"] },
    { n: "残碑林", id: "taixu/canbeilin", p: [0, 2], exits: ["n", "s"] },
    { n: "悬镜廊", id: "taixu/xuanjinglang", p: [0, 1], exits: ["n", "s"] },
    { n: "太虚心", id: "taixu/taixuxin", p: [0, 0], exits: [] }
];
