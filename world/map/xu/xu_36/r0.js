this.inherits(ROOM);
this.name = "塔门";
this.desc = "这一层没有光，睁着眼和闭着眼一样，走路要靠摸。\n塔里没有声音，只有自己的脚步，一步一个回声。";
this.exits = { north: "xu/xu_36/r1" };
this.set_npc("xu/xu_36/m0");
this.set_obj(["money/gold", 1]);
