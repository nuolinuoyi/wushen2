this.inherits(ROOM);
this.name = "塔门";
this.desc = "塔心是一口井，井口封着铁盖，铁盖上有一圈手印。\n石阶被踩得很光，中间低两边高，是很多只脚磨出来的。";
this.exits = { north: "xu/xu_20/r1" };
this.set_npc("xu/xu_20/m0");
this.set_obj(["money/gold", 1]);
