this.inherits(ROOM);
this.set({
    name: "冻骨驿",
    desc: "驿站的断墙里结了厚厚的冰，冰面下隐约冻着一些东西——半截衣袖，一只靴子，还有几根弯曲的手指。驿站正中那盏本该熄灭的破灯笼，不知被谁又点了起来，灯里燃着的不是火，而是一小团蓝莹莹的冰。蓝光照在墙上，照出墙角几行炭笔字，一笔一划都冻在墙里，笔画末端挂着细细的冰凌。",
    exits: { north: "shuanghaigu/fengxueguan", south: "shuanghaigu/gudaokou" }
});
this.set_npc("npc/shuanghaigu/bingpo", "npc/shuanghaigu/xuexiao", "npc/shuanghaigu/xuexiao");
