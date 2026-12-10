this.inherits(ROOM);
this.name = "巷口";
this.desc = "厅里立着一面面碎镜，镜子里的人比你早动半拍。\n这里的时间不太对，你觉得过了很久，其实只走了几步。";
this.exits = { north: "xu/xu_16/r1" };
this.set_npc("xu/xu_16/m0");
this.set_obj(["money/gold", 1]);
