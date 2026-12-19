this.inherits(ROOM);
this.set({
    name: "药棚",
    desc: "竹棚还在，棚顶的草席烂得只剩一个骨架，阳光漏下来，在泥地上筛出一片碎金。一排排晾药架子横在棚里，竹匾中的草药早成了黑渣，有几匾却还透着水色，仿佛昨天才有人翻晒过。架子尽头挂着一件浆洗得发白的药童短袄，两袖空荡荡地在风里晃，袖口却干干净净，半点泥也没沾。",
    exits: { north: "xiyuan/kutengjing", south: "xiyuan/pumen" }
});
this.set_npc("npc/xiyuan/tengyao", "npc/xiyuan/tengyao", "npc/xiyuan/shouyuan");
