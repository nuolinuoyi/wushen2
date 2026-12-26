this.inherits(ROOM);
this.set({
    name: "冷星原",
    desc: "过了余烬坡，灰原豁然铺展到天边。这里的地面冷得反常，踩下去没有脚印，灰层下面是一整块发青的旧熔壳，壳面上布满细细的裂纹，裂纹里透出一点极暗的红光，像地底还埋着没有烧完的东西。原上每隔几丈便斜插着一根烧黑的长木，木上挂着布条，布条早被灰扑成了灰白色，风一吹才露出里面原本的靛蓝。远处有几处塌下去的浅坑，坑底堆着成片的星烬，灰白里透着一点银亮，那是星子烧到最后一程才有的颜色。有人在这原上走过，走得很慢，每走三步便蹲下去，从灰里把还亮着的那一点捡起来，揣进怀里。",
    exits: { north: "xingjin/shijintai", south: "xingjin/yujinpo" }
});
this.set_npc("npc/xingjin/chuihuike", "npc/xingjin/pengjiuren", "npc/xingjin/shoudenghuo");
