this.inherits(ROOM);
this.set({
    name: "风箱廊",
    desc: "一条极长的石廊，两侧整齐排着上百只巨大的木风箱，每一只都比人高出两头，拉杆上包着被手心磨亮的旧布。风箱一呼一吸，廊里便掀起一阵一阵热风，风口处悬着的风铃被吹得嗡嗡作响，凑近了才听出那不是铃，是一串挂在风口上的旧铁片，被热气磨得只剩薄薄一层。廊子往里，热气越来越重，石壁上凝着一层薄薄的水汽，摸上去烫手。",
    exits: { north: "daye/luzha" }
});
this.set_npc("npc/daye/gufengtong", "npc/daye/gufengtong", "npc/daye/gufengtong");
