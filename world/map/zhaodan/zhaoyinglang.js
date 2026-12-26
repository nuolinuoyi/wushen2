this.inherits(ROOM);
this.set({
    name: "照影廊",
    desc: "一条很长的廊子，两侧不是墙，是一面挨着一面的立镜，镜与镜之间只隔着窄窄的铜框。走在廊中，左右都是自己的影子，一个挨着一个，一路排到廊子尽头；可你走过三步再回头看，那些影子还留在原处，没有跟上来，仍是向前微微躬着身子的模样，像在等谁。廊顶悬着一排铜钩，钩上不挂灯，各悬着一只空了的铜盆，盆底残留着水渍干后的白痕。廊里静得不通风，你的脚步声落下去，左右两面镜子各回一声，一前一后，总觉得多出来一个人的脚步。",
    exits: { north: "zhaodan/xixinchi", south: "zhaodan/jingmen" }
});
this.set_npc("npc/zhaodan/zhaoyingmei", "npc/zhaodan/jianxinke", "npc/zhaodan/xixinpo");