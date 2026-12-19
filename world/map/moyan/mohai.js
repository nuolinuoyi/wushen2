this.inherits(ROOM);
this.set({
    name: "墨海",
    desc: "二层的尽头没有墙，只有一汪漫到脚下的大湖。湖是墨做的，黑得能映出星星，却没有一片浪花。湖心浮着一方残破的碑，碑上刻满了字，字迹却像活物一样在石碑上缓缓爬动，爬到碑沿就掉进墨里，溅起一圈极细的涟漪，随即融成一团更浓的墨。碑前浮着一个没有五官的人形，通体由墨凝成，它缓缓抬起手，向你勾了勾指。",
    exits: { south: "moyan/cangshuer" }
});
this.set_npc("npc/moyan/moyan");
