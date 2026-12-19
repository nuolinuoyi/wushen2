/* 副本 1：雾吞竹林（0–100） */
this.inherits(AREA);
this.set({
    id: "zhulin", name: "雾吞竹林", first: "zhulin/zhujing", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 120000, pot: 120000, score: 100, room_path: "zhulin/", ss_title: "破雾",
    desc: "青芜镇南的竹林，十年前还只是一片寻常的绿。有一夜镇里的更夫听见竹林深处传来一声女人的叹息，第二日清早，整片林子就起了雾。雾是活的，会吃人——镇里先后进去了七八个胆大的后生，没有一个回来。里正说，雾的心里头住着个东西。",
    drops: ["book/book#qingming_jianjue", "book/book#kaibei_zhang", "book/book#qingluan_bu",
        "eq/zhulin/jian", "eq/zhulin/yi", "eq/zhulin/xue", "eq/zhulin/huan",
        "res/qingzhu_xin", "st/xuanjing", "cash/saodang"]
});
this.map = [
    { n: "竹径", id: "zhulin/zhujing", p: [0, 2], exits: ["n"] },
    { n: "雾林深处", id: "zhulin/wulin", p: [0, 1], exits: ["n", "s"] },
    { n: "竹窟", id: "zhulin/zhuku", p: [0, 0] }
];
