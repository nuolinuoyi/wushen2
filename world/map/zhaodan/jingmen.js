this.inherits(ROOM);
this.set({
    name: "镜门",
    desc: "一面竖起来的巨大铜镜，高约三丈，镜面微微鼓起，像一滴凝在半空的露珠。镜框是素铜的，没有一丝雕花，只在四角各嵌着一枚小铜钮，钮上被无数只手摸得发亮。走近了照，镜里的人影清清楚楚，眉眼衣纹分毫不差，可你若抬手，镜里那只手总慢上极微的一瞬——慢得几乎看不出来，看久了却让人心里发毛。镜前铺着一溜青灰色的蒲团，蒲团旧得发黑，膝印还深深地陷在里头；最后一只蒲团是空的，摆在最末，像是给下一个来照镜的人留的。",
    exits: { north: "zhaodan/zhaoyinglang" }
});
this.set_npc("npc/zhaodan/shoujingren", "npc/zhaodan/shoujingren", "npc/zhaodan/shoujingren");