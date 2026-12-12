this.inherits(ROOM);
this.name = "断桥外";
this.desc = "桥塌了一半，剩下的半截伸进砂里。桥墩上还挂着一截铁链，链子被砂磨得发亮。\n桥底下有风出来，风里带着一点腥。";
this.exits = {
    west: "ye/shatan",
    east: "ye/jiuyi"
};
this.tao_rate = 1.4;
this.tao_note = "桥墩底下的砂被风掏空过，翻起来省力。";
this.add_action("淘砂", "淘砂");
