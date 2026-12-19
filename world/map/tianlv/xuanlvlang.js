this.inherits(ROOM);
this.set({
    name: "悬律廊",
    desc: "一条两侧悬满长律的廊子。律条写在一条条极长的素绢上，从廊顶垂下来，垂到人肩头高，绢上密密麻麻写着小字，写的都是「此罪当几何」「此功当几何」，一条一条，斤两分明，没有一句多余的话。廊中无风，绢条却微微摆着，像有什么看不见的东西在称它们。走在廊里，脚下每一步都量得极准，多一步是错步，少一步也是错步。",
    exits: { north: "tianlv/wenlvjie", south: "tianlv/lvmen" }
});
this.set_npc("npc/tianlv/xuanlvmei", "npc/tianlv/xuanlvmei", "npc/tianlv/zhixian");
