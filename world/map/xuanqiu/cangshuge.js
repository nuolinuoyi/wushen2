this.inherits(ROOM);
this.set({
    name: "藏书阁",
    desc: "藏书阁里静得能听见书页自己翻动的声音。一架架的书从地面码到梁上，书脊上贴着玄色的标签，按「器」「御」「身」「经」四类排开。阁门外的廊下，气质温润的温如晦常倚着栏杆看书，手边袖口总沾着些墨痕。",
    exits: { west: "xuanqiu/zhongting" }
});
this.no_fight = true;
this.set_npc("npc/xuanqiu/wenrumei");
