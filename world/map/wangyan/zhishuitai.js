this.inherits(ROOM);
this.set({
    name: "止水台",
    desc: "一座方方正正的白石台，台面凹下去浅浅一层，盛着一池纹丝不动的水。那水清得不见底，也不映人——低头去看，水里什么也没有，空空荡荡的，像是这一池水把看它的人也给忘了个干净。台沿刻着一圈极小的小字，是某个人一夜之间写下的，写着写着，写到「不可说」三字，笔锋忽然收住，后头便再没添一字。偶有一片落花飘到水上，不浮不沉，就停在原处，像也忘了自己该往哪去。",
    exits: { north: "wangyan/wangyanxin", south: "wangyan/dujinglang" }
});
this.set_npc("npc/wangyan/shuoshuweng", "npc/wangyan/nianhuagui", "npc/wangyan/dujingyan");
