this.inherits(ROOM);
this.name = "巷口";
this.desc = "墓碑上刻着名字，名字都被磨平了，只剩下刻痕的深浅。\n走到这里，声音就没了，脚步落在砂上没有回声。";
this.exits = { north: "xu/xu_30/r1" };
this.set_npc("xu/xu_30/m0");
this.set_obj(["money/gold", 1]);
