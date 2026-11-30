this.inherits(ROOM);
this.name = "客舍";
this.desc = "砂城唯一还点着灶的地方。老板娘不说价，只问你从哪个垠来。\n桌子是旧的，擦得很干净。角落里有张床，铺着一层薄砂。";
this.exits = {
    north: "yz/guangchang"
};
this.set_npc("city/dianzhu");
this.set_obj(["book/book#chang_xi", 1], ["book/zhushu", 1]);
this.add_action("睡一觉", "睡");
