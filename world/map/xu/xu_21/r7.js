this.inherits(ROOM);
this.name = "关门";
this.desc = "这里说话会传很远，传出去就听不见回来的。";
this.exits = { south: "xu/xu_21/r6" };
this.set_npc("xu/xu_21/boss");
this.set_obj(["xu/shujia", 1]);
