this.inherits(ROOM);
this.set({
    name: "剑胚林",
    desc: "这一片没有树，插的全是剑胚。半成形的剑身一根挨着一根，从地里斜斜地长出来，高矮不齐，剑脊上还留着锤打的凹痕，没有一柄开了刃。它们插得极有章法，远远望去竟真像一片林，风过时剑身相碰，叮叮当当响成一片，声音清脆得像是许多小孩子在笑。林间地上落满铜屑与铁花，踩上去一步一个浅坑；越往里走，剑胚越密，剑与剑之间的缝隙只容一人侧身而过。",
    exits: { north: "kunwu/luxin", south: "kunwu/feilu" }
});
this.set_npc("npc/kunwu/kanhuo", "npc/kunwu/jianpeiling", "npc/kunwu/luqianyi");
