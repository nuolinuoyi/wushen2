this.inherits(ROOM);
this.name = "广场";
this.desc = "砂城的中心。地面是压实的砂，踩上去有细碎的响声。\n广场边上摆着几盏不灭的灯，灯芯烧的是一种发白的砂。\n有人在这里换东西，也有人只是在等天暗。";
this.exits = {
    west: "yz/wumiao",
    east: "yz/dajie",
    south: "yz/kedian",
    north: "new/new3"
};
this.set_npc("city/laoshi");
this.add_action("看灯", "看灯");
