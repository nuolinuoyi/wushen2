this.inherits(ROOM);
this.name = "门下";
this.desc = "金库的门开着，一格一格的空框排下去，像一排没牙的嘴。\n有一扇窗，窗外是砂，砂已经堆到窗台。";
this.exits = { north: "xu/xu_17/r1" };
this.set_npc("xu/xu_17/m0");
this.set_obj(["money/gold", 1]);
