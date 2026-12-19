this.inherits(ROOM);
this.set({
    name: "青芜镇口",
    desc: "青石牌坊立在镇口，坊上的漆字被岁月磨得只剩半个「芜」字。镇口一株老槐树，树荫下摆着里正的一张缺腿木案，案上摊着户籍簿。往北是青芜老街，往东石阶高起处便是叩玄台，往南一条黄泥路通向竹林，往西隔着几垄菜地能听见湫水拍岸。",
    exits: { north: "qingwu/laojie", east: "qingwu/kouxuantai", south: "qingwu/zhulinli", west: "qingwu/qiushuidu" }
});
this.no_fight = true;
this.set_npc("npc/qingwu/lizheng");
