this.inherits(ROOM);
this.set({
    name: "渡口旧碑",
    desc: "一座早就不渡人的旧渡口。岸边斜插着一根碗口粗的木桩，桩上拴着的缆绳烂成了几缕，风一吹便轻轻晃。渡口正中立着一块一人高的青石碑，碑面被河风磨得溜光，只剩三个字还看得出笔锋：「问清楚」。碑后是半塌的栈桥头，木板一块挨着一块往河心铺过去，走到第三块就开始晃。",
    exits: { north: "tianmen/zhanqiao" }
});
this.set_npc("npc/tianmen/duzu", "npc/tianmen/duzu", "npc/tianmen/duzu");
