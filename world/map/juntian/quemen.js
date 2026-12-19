this.inherits(ROOM);
this.set({
    name: "阙门",
    desc: "一道三丈多高的旧阙门，半扇门板斜斜地搭在门轴上，朱漆一层一层剥落，露出底下的铅灰色木纹，像是很多年前被一场大雨淋褪了色，便再没人来补。门楣上悬着一块无字匾，匾额的漆也裂了，裂缝里长出细细的苔。门槛被踩得中间凹下去一块，凹处极亮，亮得能映出人影；人刚站上去，门内便远远传来一声钟响，余音久久不散。",
    exits: { north: "juntian/jiujieti" }
});
this.set_npc("npc/juntian/quemenwei", "npc/juntian/quemenwei", "npc/juntian/quemenwei");
