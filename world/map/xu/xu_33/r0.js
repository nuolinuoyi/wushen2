this.inherits(ROOM);
this.name = "门下";
this.desc = "船浮在干地上，船底没有水，帆还是张着的。\n这里的地板比别处凉，踩上去，凉意顺着脚往上走。";
this.exits = { north: "xu/xu_33/r1" };
this.set_npc("xu/xu_33/m0");
this.set_obj(["money/gold", 1]);
