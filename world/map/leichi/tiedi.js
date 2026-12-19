this.inherits(ROOM);
this.set({
    name: "铁堤",
    desc: "一条笔直的黑色长堤伸进池心，堤面是一块块浇在一起的铁板，踩上去冰凉，隐隐有细小的震颤从脚底传上来，像是池底有什么极沉的东西在翻来覆去。堤两侧的水面比别处略亮，时不时鼓起一个拳头大的水泡，破了之后散出一丝丝焦糊味。堤的尽头，池水忽然开阔。",
    exits: { north: "leichi/chixin", south: "leichi/chian" }
});
this.set_npc("npc/leichi/yundian", "npc/leichi/yundian", "npc/leichi/chili");
