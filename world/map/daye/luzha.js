this.inherits(ROOM);
this.set({
    name: "炉渣坡",
    desc: "一道由炉渣堆成的斜坡，灰黑的渣块里夹着许多没烧透的碎铁，踩上去「咔」的一声便陷下半只脚。坡上寸草不生，只有一种极薄的红苔附在渣块背风的一面，远远看着像残火没有熄尽。坡顶有一只大竹筐，筐里堆着拣出来的废料，筐沿插着一柄豁了口的旧钳；筐边蹲着的东西见有人来，慢慢直起了腰。",
    exits: { north: "daye/chixintang", south: "daye/fengxiang" }
});
this.set_npc("npc/daye/luzhajiao", "npc/daye/luzhajiao", "npc/daye/cuihuogui");
