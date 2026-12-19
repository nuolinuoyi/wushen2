this.inherits(ROOM);
this.set({
    name: "弱水津",
    desc: "一个早已废了的野渡口。滩上斜插着一块半人高的旧石碑，碑面被水汽侵蚀得坑坑洼洼，只有一行字还辨得清：「过来的人，先洗一遍自己。」碑后的水面黑得发亮，连天上的云都映不出来，只有一层一层往东推的灰白沫子。津口泊着一条无底的小舟，船帮整整齐齐，船底却不知被什么吃去了，就那么悬在沫子上，随波轻晃。远远望去，水面极静，静得让人不敢大声说话。",
    exits: { north: "ruoshui/chenyingtan" }
});
this.set_npc("npc/ruoshui/chenyingren", "npc/ruoshui/chenyingren", "npc/ruoshui/chenyingren");
