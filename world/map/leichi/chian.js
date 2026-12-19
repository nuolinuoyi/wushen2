this.inherits(ROOM);
this.set({
    name: "雷池岸",
    desc: "一湾黑沉沉的池水横在眼前，岸是黑石叠的，石缝里寸草不生，只有一层细密的焦灰。池水不流也不冻，平得像一块磨过的铁；偶尔有一道极细的电光自水面下掠过，池底便亮出一片树的影子，也不知是倒影还是沉在水底许多年的旧物。岸头立着几截残桩，桩顶系着早已褪色的红绳。",
    exits: { north: "leichi/tiedi" }
});
this.set_npc("npc/leichi/leizu", "npc/leichi/leizu", "npc/leichi/leizu");
