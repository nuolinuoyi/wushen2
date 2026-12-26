this.inherits(ROOM);
this.set({
    name: "空井巷",
    desc: "街走到头折进一条小巷，巷子很窄，只容两人并肩，两侧是高墙，墙高得望不到顶，墙面光洁，没有砖缝，也没有门。巷子中央有几口井，井口都用整块青石凿的，井沿被磨得极光滑，井绳的勒痕一圈叠着一圈，勒得很深。井里没有水，探头往下看，也看不见底；什么都看不见，可只要凑得够近，便能觉出一股极轻的吸力，把衣角、发梢、连同心里刚泛起的念头一起往里拽。井沿上有一根断了的井绳垂在里头，绳头正在半空中慢慢打转，转得极慢，看不出是往下掉，还是往上飘。",
    exits: { north: "wuhe/wuhexin", south: "wuhe/wuyingjie" }
});
this.set_npc("npc/wuhe/shiwusou", "npc/wuhe/tunshengtong", "npc/wuhe/wangxiangke");
