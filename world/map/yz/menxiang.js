this.inherits(ROOM);
this.name = "势力巷";
this.desc = "一条比长街窄一半的巷子，两边是六扇不一样的门。巷子中间铺着碎石，石缝里长着发白的草。\n有人在门下坐着，有人只是靠着门框看人。巷口的木牌上刻着一行浅字：九垠六门，各走各的。";
this.exits = {
    south: "yz/xukou",
    east: "men/fan/men",
    west: "men/hui/men",
    north: "men/chang/men",
    northeast: "men/kong/men",
    northwest: "men/wu/men",
    southeast: "men/luo/men"
};
this.add_action("看木牌", "看木牌");
