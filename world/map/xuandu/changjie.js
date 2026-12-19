this.inherits(ROOM);
this.set({
    name: "长街",
    desc: "当年玄都最繁华的一条街，两旁的铺面还挂着褪成灰白的招幌，只是门里早已空无一人。街面铺的青石板被什么重物一路拖行，划出两道笔直的深沟，直通街尽头那口井。街心塌了一个大坑，坑底积着一层厚厚的、灰白色的细沙；你走近时，那层沙忽然旋起一个矮矮的涡，沙粒磨擦的声音细密得像有人在暗处磨牙。街边还立着几尊镇门石兽，眼窝里嵌的晶石一明一灭，像是醒着。",
    exits: { north: "xuandu/xujing", south: "xuandu/waicheng" }
});
this.set_npc("npc/xuandu/shigusha", "npc/xuandu/shixiang", "npc/xuandu/shigusha");
