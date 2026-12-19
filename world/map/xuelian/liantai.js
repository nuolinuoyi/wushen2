this.inherits(ROOM);
this.set({
    name: "莲台",
    desc: "栈道的尽头是一座浮在水面上的石台，石台边缘被血莲围得严严实实。台心有一方浅浅的凹槽，槽里还剩着半洼暗红的液体，液面上浮着一层薄薄的白雾。石台的四个角各雕着一朵怒放的血莲，莲心里供着小小的玉牌，牌上刻着名字，字迹被水汽浸得模糊了。台边站着一个穿幽泉教服的人，教服却洗得发白，像已经离教许多年了。",
    exits: { north: "xuelian/xuechixin", south: "xuelian/zhandao" }
});
this.set_npc("npc/xuelian/shihunyao", "npc/xuelian/panjiao", "npc/xuelian/panjiao");
