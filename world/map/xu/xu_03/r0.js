this.inherits(ROOM);
this.name = "巷口";
this.desc = "桥断了一半，剩下那半段还架在河上，走过去的人都说桥在喘。\n院里有一口锅，锅底结了很厚的一层，撬不动。";
this.exits = { north: "xu/xu_03/r1" };
this.set_npc("xu/xu_03/m0");
this.set_obj(["money/gold", 1]);
