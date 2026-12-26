this.inherits(ROOM);
this.set({
    name: "沙头",
    desc: "一弯细白的沙嘴，从洲上斜斜探进水里，沙粒极细，踩上去脚下会轻轻陷进半寸，抬起脚，沙又慢慢地流回去，把脚印自己填平。沙嘴上散着几片白芦叶，叶片细长，被水气浸得发亮，叶尖上还挂着露。水边浅处立着几根竹桩，桩上系着极细的渔线，线下垂进水里，线尾不挂钩，只吊着一小撮白芦花，被水推得轻轻打转。沙嘴尽头蹲着个戴斗笠的老人，面前摊着半张破网，手里捏着一根梭子补得仔细，头也不抬：「来赶潮的？潮还早，坐会儿。」",
    exits: { north: "wangji/oumengtan" }
});
this.set_npc("npc/wangji/shouzhouweng", "npc/wangji/shouzhouweng", "npc/wangji/shouzhouweng");