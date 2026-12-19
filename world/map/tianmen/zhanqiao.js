this.inherits(ROOM);
this.set({
    name: "断栈桥",
    desc: "一条左高右低、勉强还连着两岸的旧栈桥。木板被水泡得发黑，板缝里塞满了淤泥和碎草，一脚踩下去，板子便发出一声悠长的呻吟。桥栏早没了，桥外就是灰黄的河水，水面上漂着几截朽木和一只翻扣的旧斗笠。桥中段有一处塌了半边，往下的板缝里伸出一截黑黢黢的桩头，正对着你的脚。",
    exits: { north: "tianmen/hexi", south: "tianmen/dukou" }
});
this.set_npc("npc/tianmen/muzhuang", "npc/tianmen/muzhuang", "npc/tianmen/shuilang");
