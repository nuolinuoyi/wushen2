this.inherits(ROOM);
this.set({
    name: "律门",
    desc: "一座青石牌门，门楣上只悬着一杆小秤，秤杆极细，秤盘空着，被风吹得缓缓打转。门柱两侧刻着两行极小的字，左行是「天网恢恢」，右行却只有「疏而不失」四字，中间空着两块，像是当初刻字的人特意留了让后人自己去填的。门内有一条笔直的青石道，道面极平，连一块翘起的石砖也没有；踏上这青石道，人不由自主便挺直了脊背。",
    exits: { north: "tianlv/xuanlvlang" }
});
this.set_npc("npc/tianlv/silv", "npc/tianlv/silv", "npc/tianlv/silv");
