this.inherits(ROOM);
this.set({
    name: "藏书阁一层",
    desc: "一层的书架比人高出两倍，黑漆漆地挤在一起，只留出一条窄窄的过道。架上摆的书没有书名，书脊是素白的，抽出来一翻，纸上空空如也。角落里有一盏油灯，灯油早已熬干，灯芯却还在烧，火光青白，照得书架在地上投出的影子歪歪扭扭，不太像书架。",
    exits: { north: "moyan/cangshuer" }
});
this.set_npc("npc/moyan/moshu", "npc/moyan/shudu", "npc/moyan/shudu");
