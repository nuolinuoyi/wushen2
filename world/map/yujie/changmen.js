this.inherits(ROOM);
this.set({
    name: "阙门",
    desc: "六百年的门柱断了一根，剩下的一根还顶着半块匾额，匾上的字被凿去了，只留下刀痕纵横的底子。门里是一片塌了一半的白石广场，石缝里长出齐膝的枯草。往里看，一列石俑沿着长阶两侧站上去，一尊不歪，一尊不倒，像在等一声迟迟没有响起的卯鼓。",
    exits: { north: "yujie/chenlu" }
});
this.set_npc("npc/yujie/shouyong", "npc/yujie/shouyong", "npc/yujie/shouyong");
