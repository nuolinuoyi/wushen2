this.inherits(ROOM);
this.set({
    name: "残苑门",
    desc: "苑墙塌了半边，剩下的半堵以青砖砌成，砖缝里挤满了新长出来的草药，绿的、紫的、带白花的，一丛挨着一丛，谁也不让谁。门楣上原本嵌着一块匾，如今只剩半边，依稀认得出一个「圃」字，字口被藤蔓占了大半。门内是一片望不到边的旧苑子，药香混着腐叶的潮气扑面而来，浓得几乎能拧出水。",
    exits: { north: "xuanpu/yaoji" }
});
this.set_npc("npc/xuanpu/yaotong", "npc/xuanpu/yaotong", "npc/xuanpu/yaotong");
