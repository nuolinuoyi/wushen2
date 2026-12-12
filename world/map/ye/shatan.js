this.inherits(ROOM);
this.name = "砂海滩";
this.desc = "墟口往南是一片滩。砂子里混着细白的颗粒，指甲一刮就亮一下。\n滩上没有脚印，风一直在动，把砂推成一道一道的浅纹。";
this.exits = {
    north: "yz/xukou",
    east: "ye/duanqiao"
};
this.tao_rate = 1.0;
this.tao_note = "这滩上的砂最松，翻一翻就能翻出东西。";
this.add_action("淘砂", "淘砂");
