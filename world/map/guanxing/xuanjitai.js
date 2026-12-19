this.inherits(ROOM);
this.set({
    name: "璇玑台",
    desc: "一方残破的石台，台面刻着浑天仪的齿轮纹，一道道凹槽里滚着细如盐粒的星砂，随着看不见的节拍缓缓流动。台上有七根石柱按北斗的方位排着，阵眼处那根柱头断了，柱身的断口依稀可见被什么东西啄出的密密麻麻的凿痕——像是有一头巨鹤曾在这里日复一日地磨过它的喙。",
    exits: { north: "guanxing/xingtu", south: "guanxing/yuntai" }
});
this.set_npc("npc/guanxing/xingkui", "npc/guanxing/xingkui", "npc/guanxing/yunhe");
