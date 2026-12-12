this.inherits(ROOM);
this.name = "塔心";
this.desc = "塔里没有声音，只有自己的脚步，一步一个回声。";
this.exits = { south: "xu/xu_28/r7" };
this.set_npc("xu/xu_28/boss");
this.set_obj(["xu/shujia", 1]);
