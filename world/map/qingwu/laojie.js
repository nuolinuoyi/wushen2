this.inherits(ROOM);
this.set({
    name: "青芜老街",
    desc: "一条青石板铺就的老街，石板缝里长着茸茸的青苔。街两旁是矮矮的木楼铺面，檐下挂着风铃，风过时叮咚作响。王货郎的杂货摊支在街心，摊上从柴刀到符纸什么都有。街北尽头飘来一阵苦涩的草香，那是青芜药铺。",
    exits: { north: "qingwu/yaopu", south: "qingwu/zhenkou" }
});
this.no_fight = true;
this.set_npc("npc/qingwu/wanghuolang");
