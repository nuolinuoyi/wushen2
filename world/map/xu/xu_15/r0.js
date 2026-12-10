this.inherits(ROOM);
this.name = "渡口";
this.desc = "马场空了，栏杆还在，砂地上留着马蹄印，很新。\n岸边有一堆碎木，拼起来大概是一条船。";
this.exits = { north: "xu/xu_15/r1" };
this.set_npc("xu/xu_15/m0");
this.set_obj(["money/gold", 1]);
