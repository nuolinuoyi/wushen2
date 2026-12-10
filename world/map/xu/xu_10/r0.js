this.inherits(ROOM);
this.name = "巷口";
this.desc = "这条巷子里的声音会被吃掉，你喊一声，只听见自己的心跳。\n走到这里，声音就没了，脚步落在砂上没有回声。";
this.exits = { north: "xu/xu_10/r1" };
this.set_npc("xu/xu_10/m0");
this.set_obj(["money/gold", 1]);
