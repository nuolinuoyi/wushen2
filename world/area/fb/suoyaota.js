/* 副本 11：锁妖塔（组队，500–900） */
this.inherits(AREA);
this.set({
    id: "suoyaota", name: "锁妖塔", first: "suoyaota/tamen", is_copy: true, is_show: true,
    is_diffi: false, is_multi: true, expend: 10, exp: 16000000, pot: 16000000, score: 100, room_path: "suoyaota/", ss_title: "镇塔",
    desc: "观云渡北面的九层铁塔，是玄都陷落后东陆修士合力铸的，塔里一层一层锁着当年从墟潮里逃出来的妖物。三年前塔顶的铜铃开始无风自响，守塔人说，塔顶锁着的那位要出来了。寻常人进塔是送死，因此塔门只对结伴而行的人开。",
    drops: ["book/book#liushuang_jianzhen", "book/book#shuangtian_jimie_jian", "book/book#wuxiang_youying",
        "book/book#hantian_zhang", "book/book#jiuyou_shitian", "book/book#taotie_tuntian_shi",
        "eq/suoyaota/gun", "eq/suoyaota/yi", "eq/suoyaota/xue", "eq/suoyaota/huan",
        "res/zhenya_suolian", "res/xuhe", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "塔门", id: "suoyaota/tamen", p: [0, 3], exits: ["n"] },
    { n: "第一层", id: "suoyaota/diyiceng", p: [0, 2], exits: ["n", "s"] },
    { n: "第二层", id: "suoyaota/dierceng", p: [0, 1], exits: ["n", "s"] },
    { n: "塔顶", id: "suoyaota/tading", p: [0, 0] }
];
