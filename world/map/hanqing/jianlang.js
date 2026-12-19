this.inherits(ROOM);
this.set({
    name: "简廊",
    desc: "一条由成排竹架撑出的长廊，架上整整齐齐码着一卷一卷的竹简，用皮绳编得方正，简上墨字密密层层，隔着一步远便看不大清了。廊子的光不知从哪来，落在竹简上不偏不倚，每一卷都照见半面，另半面隐在影里——像有些事，天生就只肯让人看一半。偶有风从廊子深处穿过来，简页相击，发出细碎而整齐的「哗、哗」声，像谁在极有耐心地翻着什么。",
    exits: { north: "hanqing/duanjianlin", south: "hanqing/mochi" }
});
this.set_npc("npc/hanqing/duanjianke", "npc/hanqing/duanjianke", "npc/hanqing/bianshenggui");
