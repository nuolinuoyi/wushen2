this.inherits(ROOM);
this.set({
    name: "废炉坪",
    desc: "山腰一片开阔的平地，散着十几座熄了火的旧炉。炉膛黑黢黢的，张着一张一张沉默的嘴，炉口的耐火砖烧成了暗红色，裂纹里嵌满凝固的铜泪。坪上到处是铸废了的器物：缺了半边的鼎、断成两截的钟、只铸出一只耳的爵，全都歪在草丛里，草从铜锈里长出来，竟也是青金色的。离得最近的那座炉忽然「啵」地响了一声，像是里面的什么东西翻了个身，炉灰下透出一点暗红的火光。",
    exits: { north: "kunwu/peilin", south: "kunwu/tongjie" }
});
this.set_npc("npc/kunwu/luqianyi", "npc/kunwu/luqianyi", "npc/kunwu/jianpeiling");
