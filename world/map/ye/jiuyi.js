this.inherits(ROOM);
this.name = "旧驿";
this.desc = "一间只剩三面墙的驿舍，屋顶拿砂袋压着。墙根堆着别人留下的柴，柴是干的。\n门口挂着一块牌，牌上原本写着地名，现在只剩一个「驿」字。";
this.exits = {
    west: "ye/duanqiao"
};
this.tao_rate = 1.8;
this.tao_note = "驿舍后头的砂里埋着旧年的东西，翻得深，出得也多。";
this.add_action("淘砂", "淘砂");
