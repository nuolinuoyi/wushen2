this.inherits(ROOM);
this.set({
    name: "芦渡口",
    desc: "水汀边横着一条半沉的旧竹筏，筏身被水泡得发黑，筏面上却干干净净，连一片落叶也没有。竹筏两头各竖着一根细竹竿，竿顶系着褪色的青布条，布条被露水打得湿透，垂着，一动不动。渡口的水面上浮着一层薄薄的白气，白气下面能看见水草贴着卵石轻轻摇，摇得极慢。岸边的芦苇齐腰高，叶面上挂着密密的水珠，风一来，整丛芦叶一齐低下去，水珠便成串地滚落，落进水里「嘀嗒」一声，一声接一声，像有人在很远的地方数着数。",
    exits: { north: "bailu/zhanlutan" }
});
this.set_npc("npc/bailu/shouluren", "npc/bailu/shouluren", "npc/bailu/shouluren");
