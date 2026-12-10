this.inherits(ROOM);
this.name = "巷口";
this.desc = "仓里的粮早就搬空了，只剩下一层层落下来的灰和谷壳。\n这条巷子窄，两边的墙伸手就能同时摸到。";
this.exits = { north: "xu/xu_04/r1" };
this.set_npc("xu/xu_04/m0");
this.set_obj(["money/gold", 1]);
