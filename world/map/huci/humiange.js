this.inherits(ROOM);
this.set({
    name: "狐眠阁",
    desc: "残殿后面是一间小小的阁楼，阁楼里铺着厚厚的干草，干草上蜷着一团雪白的影子。走近了才看清，是一只小小的白狐，九条尾巴蓬松地铺在身下，每一条尾尖都燃着一簇幽绿的火。它似乎睡着了，耳朵却在你踏进门槛的一瞬轻轻动了动。阁楼壁上挂着一面铜镜，镜面蒙尘，映不出人影，只映出一团白。",
    exits: { south: "huci/candian" }
});
this.set_npc("npc/huci/jiuweihu");
