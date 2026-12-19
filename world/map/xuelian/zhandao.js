this.inherits(ROOM);
this.set({
    name: "血莲栈道",
    desc: "栈道沿着渊壁盘下去，两边满满都是血莲。莲叶肥厚，颜色深得发紫，叶面上浮着一层湿漉漉的亮光；莲花半开半合，花瓣尖上凝着一点暗红，像是刚刚沾过血。栈道板朽得厉害，缝隙里长出细细的根须，根须扎进莲叶底下，一直连到渊底那片看不见的水里。空气里有一种绵软的甜香，闻久了太阳穴发胀。",
    exits: { north: "xuelian/liantai" }
});
this.set_npc("npc/xuelian/xueliankui", "npc/xuelian/xueliankui", "npc/xuelian/shihunyao");
