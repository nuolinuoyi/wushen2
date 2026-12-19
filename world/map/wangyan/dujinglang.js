this.inherits(ROOM);
this.set({
    name: "读经廊",
    desc: "一条极长的石廊，廊柱之间坐着许多人，一人一卷经，皆垂着眼，嘴唇微微动，却听不见半点声音。廊壁上密密刻着经文，字迹工整，可凑近了看，每一个字都少了一两笔——有的少了点，有的少了捺，读起来像是被谁把话说到一半，又咽了回去。廊里有一种奇异的静，静得让人不敢咳嗽；偶尔有人翻卷，纸声也只响到一半便没了。",
    exits: { north: "wangyan/zhishuitai", south: "wangyan/shimen" }
});
this.set_npc("npc/wangyan/dujingyan", "npc/wangyan/dujingyan", "npc/wangyan/nianhuagui");
