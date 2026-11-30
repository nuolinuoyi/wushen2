this.inherits(ROOM);
this.name = "授录室";
this.desc = "墙上挂着一排木匣，匣子里是薄薄的砂纸。砂纸上印着字，字很轻，像随时会被风吹散。\n守在这里的人说，挑一张，别挑太多。";
this.exits = {
    west: "new/new1",
    east: "new/new3"
};
this.set_npc("city/shoumiao");
this.set_obj(["book/book#sword", 1], ["book/book#force", 1], ["book/book#dodge", 1], ["eq/t0/jian", 1], ["eq/lv0/cloth", 1]);
