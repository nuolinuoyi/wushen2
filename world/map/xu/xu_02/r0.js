this.inherits(ROOM);
this.name = "巷口";
this.desc = "井早就干了，绳子还在井沿上挂着，一直没人收。\n墙根下堆着旧东西，翻一翻，全是没用的。";
this.exits = { north: "xu/xu_02/r1" };
this.set_npc("xu/xu_02/m0");
this.set_obj(["money/gold", 1]);
