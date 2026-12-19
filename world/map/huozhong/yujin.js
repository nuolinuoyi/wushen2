this.inherits(ROOM);
this.set({
    name: "余烬长街",
    desc: "一条笔直的长街从火门一直通向宫城方向，街面铺着烧裂的青砖，砖缝里嵌着暗红的炭渣，踩上去「咯吱」作响。两旁的屋檐尽数塌了，焦黑的房梁横七竖八地斜插在墙上，像一排烧折了的肋骨。街心有一辆烧得只剩铁架的车，车辕还套着半截烧化的马骨；墙角一座铁铺的炉膛里，居然还烧着一小团不肯灭的火。",
    exits: { north: "huozhong/shiqiao", south: "huozhong/huomen" }
});
this.set_npc("npc/huozhong/yanhai", "npc/huozhong/yanhai", "npc/huozhong/jiaoji");
