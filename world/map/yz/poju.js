this.inherits(ROOM);
this.name = "破局";
this.desc = "一间没有门的屋子，墙上钉满了木牌。每块牌子上写着一个名字和一行小字。\n最上面那块是新钉的，钉子还没生锈。";
this.exits = {
    east: "yz/wumiao",
    south: "yz/dajie"
};
this.set_npc("city/jizhang");
this.set_npc("city/shugu");
