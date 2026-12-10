this.inherits(ROOM);
this.name = "巷口";
this.desc = "钟是哑的，敲下去没有声音，钟身却在震。\n镜子里的人先动，你不动，它也慢慢停了。";
this.exits = { north: "xu/xu_22/r1" };
this.set_npc("xu/xu_22/m0");
this.set_obj(["money/gold", 1]);
