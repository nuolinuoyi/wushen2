this.inherits(ROOM);
this.name = "塔门";
this.desc = "塔门没有锁，门轴却在响，像有人每天都开门开了一百年。\n塔里没有声音，只有自己的脚步，一步一个回声。";
this.exits = { north: "xu/xu_06/r1" };
this.set_npc("xu/xu_06/m0");
this.set_obj(["money/gold", 1]);
