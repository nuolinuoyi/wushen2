this.inherits(ROOM);
this.set({
    name: "折楼影",
    desc: "水面在这一处忽然像被谁竖了起来，朝着前方斜斜地立着，立成一道半透明的墙。墙里影影绰绰全是楼阁的影子：飞檐、回廊、朱漆的柱，一样样都映得清清楚楚，只是整个儿是歪的，像是倒映在了一面弯曲的水镜里。你从墙边走过，墙上那些窗格后的灯影便随着你的脚步一盏一盏亮过去，又一盏一盏灭掉。",
    exits: { north: "yunmeng/loushen", south: "yunmeng/shuijing" }
});
this.set_npc("npc/yunmeng/shuijiao", "npc/yunmeng/mijing", "npc/yunmeng/wuying");
