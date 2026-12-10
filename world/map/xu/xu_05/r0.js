this.inherits(ROOM);
this.name = "门下";
this.desc = "地窖里还留着矾的酸味，账本一摞摞堆在墙角，没人来核对。\n空气里有股陈味，像开了很久的坛子。";
this.exits = { north: "xu/xu_05/r1" };
this.set_npc("xu/xu_05/m0");
this.set_obj(["money/gold", 1]);
