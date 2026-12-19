this.inherits(ROOM);
this.set({
    name: "无声殿",
    desc: "一座极大的空殿，殿中摆着九口编钟，从大到小排成一列，钟架是黑漆的楠木，漆面完好如新。殿里静得出奇：你听不见自己的脚步声，也听不见呼吸声，可那九口钟偏偏在响，一声接着一声，每一声都像是从你心里响出来的，不是耳朵。殿柱上挂着旧乐正的谱牌，牌上刻着半支曲子，刻到一半便断了笔痕。有人站在钟架前，把耳朵凑近最大的那口钟，一听就是很多年。",
    exits: { north: "juntian/juntianxin", south: "juntian/jiujieti" }
});
this.set_npc("npc/juntian/jiuyuezheng", "npc/juntian/yazhongling", "npc/juntian/sijiejiashi");
