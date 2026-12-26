this.inherits(ROOM);
this.set({
    name: "余烬坡",
    desc: "坡不大，是一堆被风推起来的灰积成的，坡脊上踩着一行浅浅的脚印，鞋底纹路已经被灰填平了。坡脚散着铁皮拼的水缸、烧穿了底的瓦盆，还有一只只剩三只脚的小火炉，炉膛里明明没有柴，却始终红着一小块，像有人临走前忘了把它踩灭。灰坡上长着一丛一丛枯瘦的草，草叶都朝着东边倒，倒得整整齐齐。风一过，坡顶就起了薄薄一层灰雾，灰雾里有极细的火星飘起来，一闪就灭了，灭了又亮，像是这原上还记着哪里是火。",
    exits: { north: "xingjin/lengxingyuan" }
});
this.set_npc("npc/xingjin/shijintong", "npc/xingjin/shijintong", "npc/xingjin/shijintong");
