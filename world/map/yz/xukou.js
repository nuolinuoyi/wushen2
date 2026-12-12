this.inherits(ROOM);
this.name = "墟口";
this.desc = "长街的尽头是一道矮墙，墙外没有路，只有一片发白的空。\n空地的中央立着一块石碑，碑面上刻着一行浅字：此处向下。\n据说踩上去的人，会掉进另一个垠。";
this.exits = {
    west: "yz/dajie",
    east: "yz/menxiang",
    south: "ye/shatan"
};
this.add_action("下到墟里", "下去");
