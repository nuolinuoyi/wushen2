this.inherits(ROOM);
this.set({
    name: "聚义厅",
    desc: "礁岛上最高的一间木屋，四面没窗，只靠屋顶的几道缝透光。屋里摆着一张用黑船板拼成的长桌，桌上搁着一柄缺口的砍刀和半坛烈酒，坛口的封泥上印着一只握拳的图案。墙上挂满了从商船上扒下来的招旗，一面一面叠在一起，像一面补丁摞补丁的墙。梁上悬着一只铃铛，铃舌却用布裹上了。",
    exits: { north: "heifan/qijian", south: "heifan/zhanqiao" }
});
this.set_npc("npc/heifan/shuifei", "npc/heifan/dushi", "npc/heifan/dushi");
