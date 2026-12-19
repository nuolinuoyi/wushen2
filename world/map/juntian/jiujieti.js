this.inherits(ROOM);
this.set({
    name: "九阶梯",
    desc: "九九八十一级汉白玉阶，从阙门一侧斜斜铺向云深处，每一级都刻着细密云纹，只是年深日久，纹路大多被磨平了。阶前两侧各立着十二枚石磬，大小相次，风过时无人去敲，石磬却依次轻响，响声所及之处，玉阶便一格一格亮起淡金色的光；光走到第九级便会停一停，再等人踏上下一级。阶面很净，没有落叶，也没有灰尘，只偶尔从上面滚下一颗小石子，一路蹦跳着落进入口处的云里，很久听不见回响。",
    exits: { north: "juntian/wushengdian", south: "juntian/quemen" }
});
this.set_npc("npc/juntian/sijiejiashi", "npc/juntian/sijiejiashi", "npc/juntian/yazhongling");
