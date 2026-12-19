this.inherits(ROOM);
this.set({
    name: "圃心",
    desc: "苑子最深处是一片圆形的空圃，四周的藤蔓像篱笆一样围拢过来。空圃正中种着一株人高的老树，树干竟长成了佝偻的人形，臂上腰间缠满新藤，挂着一只朽烂的竹篓。树下是一圈圈翻得极匀的松土，土色黑亮，一株极小的新苗正从树根旁探出头来，嫩绿的叶片上凝着一颗水珠。",
    exits: { south: "xuanpu/tenglang" }
});
this.set_npc("npc/xuanpu/chu");
