this.inherits(ROOM);
this.set({
    name: "底舱",
    desc: "底舱里闷得透不过气，齐膝深的黑水荡来荡去，水面上漂着腐烂的麻袋和一只倒扣的木桶。舱壁一侧堆着几只没来得及搬走的木箱，箱子上的封条早烂了，箱里却干干净净，只铺着一层细细的白沙。你听见水下有东西在拖动铁链，一拖一停，很有耐心。",
    exits: { north: "chenzhou/shuigui", south: "chenzhou/jiaban" }
});
this.set_npc("npc/chenzhou/lishi", "npc/chenzhou/lishi", "npc/chenzhou/nimin");
