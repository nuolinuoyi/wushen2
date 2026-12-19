this.inherits(ROOM);
this.set({
    name: "湖畔",
    desc: "湖面平得像一整块凉透了的铁，望不到边。岸边停着七八条空渔船，缆绳还系在木桩上，船底却都冻着一层薄薄的白冰——这可是六月天。湖水清得出奇，能看见浅处的水草，再往深处便是一团化不开的青黑，青黑正中隐隐约约有一点圆形的轮廓，不细看还以为是湖底一块大石。",
    exits: { north: "bishui/dijie" }
});
this.set_npc("npc/bishui/nishui", "npc/bishui/nishui", "npc/bishui/nishui");
