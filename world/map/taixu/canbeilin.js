this.inherits(ROOM);
this.set({
    name: "残碑林",
    desc: "门洞之后是一片很大的碑场，断碑立得密密麻麻，没有两座是完好的，有的断了顶，有的裂成两半，有的只剩底座，还倔强地立在原地。碑面全被磨平了，字迹一点也没剩；伸手摸一摸，石面却比看上去凉得多，凉得指腹发麻。碑与碑之间长着细细的草，草是白的，没有叶子，只有一根一根直立的细茎，风过时，草茎便一齐轻轻一颤，不弯也不倒。林子中央横着一块极大的卧碑，碑身斜斜陷进地里半截，露出来的碑额上隐约能辨出几个极浅的刻痕，凑近细看，刻痕竟是空的——像被人刮去了一层，底下露出的还是石，可那几个位置却比周围暗了一线。",
    exits: { north: "taixu/xuanjinglang", south: "taixu/quemen" }
});
this.set_npc("npc/taixu/saobeizhe", "npc/taixu/jingzhongke", "npc/taixu/xuying");
