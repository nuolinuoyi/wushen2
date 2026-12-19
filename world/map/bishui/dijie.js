this.inherits(ROOM);
this.set({
    name: "湖底阶",
    desc: "一级级石阶从岸边一直延伸进湖底，阶面湿滑，两壁是长满水苔的青石。头顶的湖水像一匹倒悬的青绸，纹丝不动，连一个气泡都不冒。石阶两侧每隔十级立着一只铜灯奴，灯里没有火，只盛着一汪极亮的蓝光，把阶面照得清清楚楚——照见每级台阶上都刻着同一个字：「静」。",
    exits: { north: "bishui/zhongting", south: "bishui/hupan" }
});
this.set_npc("npc/bishui/zhongnu", "npc/bishui/zhongnu", "npc/bishui/shuimu");
