this.inherits(ROOM);
this.set({
    name: "雾林深处",
    desc: "雾到了这里浓得像糊，十步之外什么也看不清。四周的竹子歪歪斜斜地倒向一侧，竹节上生着一种灰白色的霉斑，斑上密密麻麻嵌着针尖大的黑点。脚下的泥地软得出奇，偶尔会踩到一截硬邦邦的东西，低头看，是半截早就烂透的竹笠，旁边还有一只布鞋。雾里传来悉悉索索的声响，像是有许多东西正贴着地面爬行。",
    exits: { north: "zhulin/zhuku", south: "zhulin/zhujing" }
});
this.set_npc("npc/zhulin/zhuyeyao", "npc/zhulin/wutengguai", "npc/zhulin/yaozhushu");
