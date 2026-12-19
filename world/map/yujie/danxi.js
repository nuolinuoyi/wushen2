this.inherits(ROOM);
this.set({
    name: "丹陛之上",
    desc: "九级丹陛，陛上是一方不大的平台。正中摆着一张旧朝漆案，案上的奏折一摞一摞堆着，纸边卷了，墨迹却像刚干不久。除了这张案，陛上什么也没有——没有龙椅，没有屏风，只有一个人背对着你站在案后，抬手翻过一页空白的奏折，翻得极慢，极认真。",
    exits: { south: "yujie/chaotang" }
});
this.set_npc("npc/yujie/que");
