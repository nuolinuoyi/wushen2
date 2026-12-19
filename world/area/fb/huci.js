/* 副本 3：荒祠狐火（180–320） */
this.inherits(AREA);
this.set({
    id: "huci", name: "荒祠狐火", first: "huci/qianting", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 1600000, pot: 1600000, score: 100, room_path: "huci/", ss_title: "照狐",
    desc: "观云渡西的芦苇荡里有一座不知供的是哪路神仙的祠堂，香火断了几十年。近些日子，渡口的船家夜里常看见祠中亮起一团团幽绿的灯，灯影里有人在唱戏，调子是几十年前就没人唱过的旧腔。有胆大的人白天推门进去看过——祠里干干净净，供桌上的三炷香，还燃着半截。",
    drops: ["book/book#qingming_jianlan", "book/book#qingluan_chengfeng", "book/book#fuling_suofa",
        "eq/huci/suo", "eq/huci/yi", "eq/huci/xue", "eq/huci/huan",
        "res/huhuo_dengxin", "res/chenmu", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "荒祠前庭", id: "huci/qianting", p: [0, 2], exits: ["n"] },
    { n: "残殿", id: "huci/candian", p: [0, 1], exits: ["n", "s"] },
    { n: "狐眠阁", id: "huci/humiange", p: [0, 0] }
];
