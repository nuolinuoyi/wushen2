this.inherits(ROOM);
this.set({
    name: "穿林径",
    desc: "芦苇在这里忽然密了起来，密密地夹出一条只能容一人通过的窄径，两侧的芦叶都垂到人肩头那么高，走过时叶子擦着脸颊，凉丝丝的，把一身都打湿了。径上的水比外头深些，没过小腿，水下是软软的泥，踩下去会陷半寸，抬脚时带起一阵浑浊。窄径的尽头歪着一块青石，石面被磨得极平，石上摆着一只敞口的陶碗，碗里盛着新接的露，露面上漂着一片芦叶，叶尖朝着来路。经过的人都说，走到这里，总要停一停，低头看看碗里的自己，再抬头往前走。",
    exits: { north: "bailu/bailuxin", south: "bailu/zhanlutan" }
});
this.set_npc("npc/bailu/chenglushu", "npc/bailu/lujianlaoweng", "npc/bailu/caiyeke");
