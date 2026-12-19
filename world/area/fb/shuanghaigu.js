/* 副本 9：霜骸古道（820–920） */
this.inherits(AREA);
this.set({
    id: "shuanghaigu", name: "霜骸古道", first: "shuanghaigu/gudaokou", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 15000000, pot: 15000000, score: 100, room_path: "shuanghaigu/", ss_title: "镇霜",
    desc: "玄都陷落那年，镇北军的三千儿郎就守在这条古道上。他们没等到援军，也没等来春天，一夜之间全被霜雪封在了原地。如今每逢朔风紧的夜里，古道上的雪会自己塌陷，露出一排排戴着铁盔的骷髅——他们还在握着刀，面朝玄都的方向。将军冢里的那位，也还醒着。",
    drops: ["book/book#chiwu_bumieshen", "book/book#xueyue_wuhen", "book/book#chiwu_fenxuejing",
        "eq/shuanghaigu/dao", "eq/shuanghaigu/yi", "eq/shuanghaigu/xue", "eq/shuanghaigu/huan",
        "res/shuanggu", "res/xuelian_zi", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "古道口", id: "shuanghaigu/gudaokou", p: [0, 3], exits: ["n"] },
    { n: "冻骨驿", id: "shuanghaigu/dongguyi", p: [0, 2], exits: ["n", "s"] },
    { n: "风雪关", id: "shuanghaigu/fengxueguan", p: [0, 1], exits: ["n", "s"] },
    { n: "将军冢", id: "shuanghaigu/jiangjunzhong", p: [0, 0] }
];
