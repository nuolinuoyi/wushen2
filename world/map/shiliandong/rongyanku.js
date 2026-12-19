this.inherits(ROOM);
this.set({
    name: "熔岩窟",
    desc: "洞窟在这里骤然开阔，脚下是一道缓缓流淌的熔岩河，火红的浆体泛着刺眼的光，热浪一浪一浪地扑在脸上。河面上横着一道天然石梁，梁面被烤得雪白，石梁下沿垂着一排石钟乳，被烤得通红。窟顶不时有碎石落下来，落进熔岩里，噗地一声化成一缕灰烟。",
    exits: { north: "shiliandong/shiliantai", south: "shiliandong/shijianping" }
});
this.set_npc("npc/shiliandong/ronghuoling", "npc/shiliandong/ronghuoling", "npc/shiliandong/shikui");
