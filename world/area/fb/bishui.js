/* 副本 15：碧水沉钟（1300–1450） */
this.inherits(AREA);
this.set({
    id: "bishui", name: "碧水沉钟", first: "bishui/hupan", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 165000000, pot: 165000000, score: 100, room_path: "bishui/", ss_title: "听钟",
    desc: "碧水湖心原本悬着一口三丈高的铜钟，钟声一起，方圆十里的湖水都要矮三寸。旧朝最后一位守钟人是个聋了八成的老妪，她把钟挪到了湖底，用自己的名字抵了钟的「声」——从那以后钟便哑了，整片湖也跟着哑了。如今湖底每隔几日会自己传出三声闷响，岸边渔户的船底应声结出薄冰。有人说那不是钟在响，是湖底那位在数：一、二、三，数到谁，谁来。",
    drops: ["book/book#suoyue_qiankun_suo", "book/book#dinghai_hunyuan_gun",
        "eq/bishui/gun", "eq/bishui/yi", "eq/bishui/xue", "eq/bishui/huan",
        "res/chenzhong_tong", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "湖畔", id: "bishui/hupan", p: [0, 3], exits: ["n"] },
    { n: "湖底阶", id: "bishui/dijie", p: [0, 2], exits: ["n", "s"] },
    { n: "沉钟庭", id: "bishui/zhongting", p: [0, 1], exits: ["n", "s"] },
    { n: "钟心", id: "bishui/zhongxin", p: [0, 0] }
];
