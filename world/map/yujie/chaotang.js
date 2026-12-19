this.inherits(ROOM);
this.set({
    name: "无字朝堂",
    desc: "殿堂高得看不见顶，一根根朱漆大柱还残留着半截描金。堂上本该挂着匾的地方，此刻只剩一面光秃秃的白墙；墙下两列朝服影子垂手站着，帽檐压得极低，都朝着同一个方向。你踏进殿门的一瞬，满堂的影子齐齐一揖，又齐齐直起身来，像一场排演了六百年的朝仪终于等来了新的看客。",
    exits: { north: "yujie/danxi", south: "yujie/chenlu" }
});
this.set_npc("npc/yujie/chaochen", "npc/yujie/chaochen", "npc/yujie/shouyong");
