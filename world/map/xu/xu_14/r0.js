this.inherits(ROOM);
this.name = "塔门";
this.desc = "这一层没有窗，墙上的灰有指头厚，脚印一直排到里面去。\n有人在墙上刻过字，刻得很浅，认不出来。";
this.exits = { north: "xu/xu_14/r1" };
this.set_npc("xu/xu_14/m0");
this.set_obj(["money/gold", 1]);
