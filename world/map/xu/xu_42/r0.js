this.inherits(ROOM);
this.name = "塔门";
this.desc = "塔尖上什么都没有，只有一块被磨平的石头，坐上去是热的。\n这里的风是回旋的，从下面上来，到这儿撞一下又下去。";
this.exits = { north: "xu/xu_42/r1" };
this.set_npc("xu/xu_42/m0");
this.set_obj(["money/gold", 1]);
