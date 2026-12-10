this.inherits(ROOM);
this.name = "营门";
this.desc = "营门还立着，旗早没了，营里的人照样按点换岗。\n马厩里没有马，槽里的草却还是新的。";
this.exits = { north: "xu/xu_07/r1" };
this.set_npc("xu/xu_07/m0");
this.set_obj(["money/gold", 1]);
