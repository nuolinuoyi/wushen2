this.inherits(ROOM);
this.set({
    name: "湫水渡",
    desc: "湫水在此处拐了个弯，水面绿得发暗，看着平静，底下却有一股拉扯船底的暗流。渡口拴着一条乌篷小船，船夫蹲在船头抽旱烟。对岸白茫茫一片，那条河的下游，据说沉着一艘大船。",
    exits: { east: "qingwu/zhenkou" }
});
this.no_fight = true;
this.set_npc("npc/qingwu/chuanfu");
