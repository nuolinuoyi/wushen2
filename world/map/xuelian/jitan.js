this.inherits(ROOM);
this.set({
    name: "幽泉祭坛",
    desc: "血池的尽头是一座半沉在水里的旧祭坛，坛上的石阶一级一级没入暗红的水中。坛心空空如也，只铺着一层厚厚的血莲瓣，瓣上隐约躺着一个人形——细腰长颈，通体由无数条暗红的莲茎织成，面孔是一朵倒开的莲，花心处两只眼睛慢慢睁了开来。它身下的血池一圈圈荡开，池水沿着石阶慢慢往上漫，每漫上一级，池边的血莲就开得更盛一分。",
    exits: { south: "xuelian/xuechixin" }
});
this.set_npc("npc/xuelian/yaomu");
