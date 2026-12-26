this.inherits(ROOM);
this.set({
    name: "忘机亭",
    desc: "竹栈尽头是一方临水的亭子，亭子没有墙，四根立柱也无需雕饰，只拿麻绳把竹竿一根根绑紧，顶上盖着厚厚的白芦席，日头照下来，席缝里漏出细碎的光，落在亭中水面上，晃成一片一片的亮。亭里没有桌椅，只在临水那一面横着一条旧竹榻，榻上搁着一卷没读完的书，书页被风翻到一半，停在那里，像是读到一半的人正好起身去看鸥鸟，便再没有回来接着读。亭角悬着一只铜铃，铃身被水汽浸得发暗，风过时有声，声也很轻，轻得像怕惊了谁。",
    exits: { north: "wangji/wangjixin", south: "wangji/oumengtan" }
});
this.set_npc("npc/wangji/wangjike", "npc/wangji/mengounv", "npc/wangji/baioukui");