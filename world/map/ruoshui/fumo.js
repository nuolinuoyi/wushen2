this.inherits(ROOM);
this.set({
    name: "浮沫洲",
    desc: "黑水正中聚起的一小片浮沫，泡沫堆得厚，踩上去软而不散，微微往上冒气。沫子间的缝隙里，偶尔露出一截木头的边角、半页泡烂的纸、一只没有鞋带的旧鞋，都像是从很远很远的下游漂过来的，漂到这里便走不动了。再往前走，浮沫渐渐稀薄，水面平得像一面打磨过的黑镜，镜中没有波，也没有风，只有水心最深处一个静静坐着的人影。",
    exits: { north: "ruoshui/shuixinjing", south: "ruoshui/chenyingtan" }
});
this.set_npc("npc/ruoshui/zhaoshuinv", "npc/ruoshui/niyingshou", "npc/ruoshui/shiyingke");
