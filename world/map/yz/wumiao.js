this.inherits(ROOM);
this.name = "旧庙";
this.desc = "砂城最老的建筑，屋顶塌了一半，香案上积着厚厚的砂。梁上挂着一口不响的钟。\n风从缺口灌进来，带着一点铁锈味。";
this.exits = {
    east: "yz/guangchang",
    west: "yz/poju",
    north: "yz/dajie"
};
this.set_npc("city/shoumiao");
