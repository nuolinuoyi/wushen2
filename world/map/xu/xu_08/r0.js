this.inherits(ROOM);
this.name = "渡口";
this.desc = "渡口只剩两根木桩，船没了，水面上还在起波纹。\n远处有船影，走近了才发现是一块立着的石头。";
this.exits = { north: "xu/xu_08/r1" };
this.set_npc("xu/xu_08/m0");
this.set_obj(["money/gold", 1]);
