this.inherits(ROOM);
this.name = "塔门";
this.desc = "塔顶没有栏杆，风很大，站上去能看见整个九垠在自己脚下转。\n有一盏灯，灯芯还在，油早干了，灯身是热的。";
this.exits = { north: "xu/xu_28/r1" };
this.set_npc("xu/xu_28/m0");
this.set_obj(["money/gold", 1]);
