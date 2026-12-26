this.inherits(ROOM);
this.set({
    name: "沾露滩",
    desc: "水汀在这里浅得只剩下脚背，露出一大片白生生的滩地，滩上的卵石都被水冲洗了不知多少年，光润得像一块块凝住的露珠。滩中央摆着几只浅浅的石盆，盆口敞着，盆底凿着细孔，孔下垫着白布，布上已经积了一层清亮的水。石盆旁散落着几把削薄的竹刀，刀身一寸宽，刃口极薄，搁在石上，刃边凝着一线水光，像刚刚才被人用过。滩上很空，除了这几只石盆与竹刀，什么也没有；唯独芦影一动，就有人从芦丛深处探出半张脸来，看了一眼，又缩了回去。",
    exits: { north: "bailu/chuanlinjing", south: "bailu/ludukou" }
});
this.set_npc("npc/bailu/caiyeke", "npc/bailu/chenglushu", "npc/bailu/lujianlaoweng");
