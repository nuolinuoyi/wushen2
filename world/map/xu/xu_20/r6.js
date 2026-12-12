this.inherits(ROOM);
this.name = "塔心";
this.desc = "塔里没有声音，只有自己的脚步，一步一个回声。";
this.exits = { south: "xu/xu_20/r5" };
this.set_npc("xu/xu_20/boss");
this.set_obj(["xu/shujia", 1]);
