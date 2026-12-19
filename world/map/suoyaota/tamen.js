this.inherits(ROOM);
this.set({
    name: "塔门",
    desc: "近看这座塔，比在渡口望见时更高，高得像是要把天戳穿。塔门紧闭，门上铸着两尊怒目金刚，金刚的胸口各嵌着一只铜环。门楣上原本刻的字被人用刀刮去了，只留下一片乱糟糟的划痕。塔脚四周堆着几块巨大的镇石，石上刻着「锁」字，字迹被风雨磨得只剩浅浅的轮廓。塔里隐约传出一声长长的、像是铁链拖地的声响。",
    exits: { north: "suoyaota/diyiceng" }
});
this.set_npc("npc/suoyaota/tawei", "npc/suoyaota/tawei", "npc/suoyaota/yaojiao");
