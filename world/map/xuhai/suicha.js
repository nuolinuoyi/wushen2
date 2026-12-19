this.inherits(ROOM);
this.set({
    name: "碎槎廊",
    desc: "残骸最密的一段。数十条大小星槎的船身交错搭叠在一起，恰好拼成一条半悬在虚潮上的长廊，脚下的木板一踩三晃，缝里透出底下灰白的光。廊柱上还挂着褪色的平安结，结下坠着小小的铜铃，虚潮一涌，满廊的铃便一齐响，铃声却没有回音，像被这片海一口吞掉了。廊子尽头，一道灰白的浪头悬在半空迟迟不落，浪心裹着一个缓缓翻卷的涡。",
    exits: { north: "xuhai/xuchaoyan", south: "xuhai/luocha" }
});
this.set_npc("npc/xuhai/chaoxiake", "npc/xuhai/chaoxiake", "npc/xuhai/shizhou");
