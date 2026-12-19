this.inherits(ROOM);
this.set({
    name: "药王台",
    desc: "园子最深处的青石高台，台下原本雕着百草，如今只剩残缺的纹路。台上摆着一张石案，案上放着一只青瓷碗，碗里的药汤还冒着极淡的热气；案旁立着一尊掉了头的药王像，断颈处被野花塞得满满的。台的四角各生着一株半人高的苦藤，藤上开满了紫色小花，无风自动。",
    exits: { south: "xiyuan/kutengjing" }
});
this.set_npc("npc/xiyuan/hengwu");
