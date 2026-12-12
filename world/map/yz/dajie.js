this.inherits(ROOM);
this.name = "长街";
this.desc = "一条被砂埋过又挖出来的长街。两边的铺子只开半扇门，门框上钉着木牌。\n牌子上写的不是店名，是今天收什么。";
this.exits = {
    west: "yz/guangchang",
    east: "yz/xukou",
    north: "yz/poju",
    south: "yz/wumiao"
};
this.set_npc("city/shouye");
this.set_npc("city/yaotong");
this.set_npc("city/tiejiang");
