this.inherits(ROOM);
this.set({
    name: "火门",
    desc: "旧京外城的门楼烧得只剩一个焦黑的框子，两个门洞塌了一个，剩下的那个还在，门板上包着的铁皮被烧成了一片片卷起的薄片，风一过就叮叮当当响。门槛下的青石裂成碎块，裂缝里透着暗红的光，温温的热气从地底一缕缕冒上来，踩上去鞋底微微发软。门里是一条笔直的长街，两旁的屋子都只剩了架子。",
    exits: { north: "huozhong/yujin" }
});
this.set_npc("npc/huozhong/huikui", "npc/huozhong/huikui", "npc/huozhong/huikui");
