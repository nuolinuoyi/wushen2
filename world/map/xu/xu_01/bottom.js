this.inherits(ROOM);
this.name = "坳底";
this.desc = "坳的最深处，砂是湿的，颜色发暗。\n有一块石板斜插在砂里，上面放着一只空匣子。匣子开着。";
this.exits = { south: "xu/xu_01/pit" };
this.set_npc("xu/shabei");
this.set_obj(["book/book#bai_xian", 1]);
