this.inherits(ROOM);
this.set({
    name: "接引桥",
    desc: "一座极细的桥，细得像一道被人从云里抽出来的线，从紫微墟的尽头一直搭到云海深处。桥面是透明的，低头能看见脚下翻涌的云一层压着一层，也看得见自己稳稳踩在云上的脚。桥头立着一盏青纸灯笼，灯下站着个素白衣袍的人影，你要过桥，得先过他那一关。",
    exits: { north: "duxu/xulang" }
});
this.set_npc("npc/duxu/jieyin", "npc/duxu/jieyin", "npc/duxu/jieyin");
