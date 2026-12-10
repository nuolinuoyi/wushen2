this.inherits(ROOM);
this.name = "巷口";
this.desc = "巢是铁做的，鸦不叫，只在夜里成群地落在墙头。\n镜子里的人先动，你不动，它也慢慢停了。";
this.exits = { north: "xu/xu_12/r1" };
this.set_npc("xu/xu_12/m0");
this.set_obj(["money/gold", 1]);
