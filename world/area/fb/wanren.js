/* 副本 v0.6：万仞壁（5600–5800） */
this.inherits(AREA);
this.set({
    id: "wanren", name: "万仞壁", first: "wanren/bijiao", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 430000000000, pot: 430000000000, score: 100, room_path: "wanren/", ss_title: "万仞",
    desc: "离了忘机渚的水，地气一路往高处走，脚下的碎石渐渐变粗，先是青苔，再是裸露的岩根，走到最后，前头再无路——不是断了，是竖起来了。一整面青黑色的绝壁横亘在眼前，壁面如削，直上直下，仰头看去，壁顶没入一层白茫茫的厚云，分不清是云压着山，还是山捅进了云里。壁脚堆着半人高的碎石与断木，石缝里斜插着许多断了的旧棍，棍头磨得溜圆，像被谁握着在石上凿了一辈子。碎石堆前的石面上刻着两个字：「万仞」。",
    drops: ["book/book#wanren_kaishan_gun", "book/book#wanren_chuanyun_qiang", "eq/wanren/qiang", "eq/wanren/yi", "eq/wanren/xue", "eq/wanren/huan", "res/wanren_shi", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "壁脚", id: "wanren/bijiao", p: [0, 3], exits: ["n"] },
    { n: "千尺栈", id: "wanren/qianchizhan", p: [0, 2], exits: ["n", "s"] },
    { n: "无字碑", id: "wanren/wuzibei", p: [0, 1], exits: ["n", "s"] },
    { n: "万仞心", id: "wanren/wanrenxin", p: [0, 0], exits: [] }
];