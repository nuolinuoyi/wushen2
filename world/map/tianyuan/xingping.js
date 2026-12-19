this.inherits(ROOM);
this.set({
    name: "星坪",
    desc: "一片由碎星铺成的平地，踩上去脚底有细碎的亮光溅起，走了几步，身后便留下一串浅浅的星屑脚印。坪边立着十九根石柱，柱顶各托一盏星灯，灯火明灭的快慢各不相同，像有人在极远处按着一盘棋的节拍敲鼓；你试着数那明灭的间隔，数到第十九下，忽然发觉自己的呼吸也跟着那个节拍走了。坪心有一道浅浅的划痕，从脚下一直伸向北方，像是被谁的指尖不经意拖出来的。",
    exits: { north: "tianyuan/jiaojiang" }
});
this.set_npc("npc/tianyuan/xingshizi", "npc/tianyuan/xingshizi", "npc/tianyuan/xingshizi");
