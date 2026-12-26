this.inherits(ROOM);
this.set({
    name: "振羽台",
    desc: "山脊在当中凹下去一块，凹成一方不大的石台，四面皆空，台下是望不到底的淡青山气。石台边缘被风刮得光洁，台面上却铺着一层薄薄的松针，踩过之后，松针下会露出细小的羽痕，一横一竖一道道，齐齐整整，像是有人天天在这里练翅膀。台心立着一只木架，架上横着一根晾杆，杆上系着十几条旧布条与几根长羽，风一吹，羽尖齐齐指向北边，指得极准，像一支支搭在弦上的箭。台角蹲着一只石鹤，石鹤的头是断的，断口平整，只剩身子朝北立着，收着翅，一动不动。",
    exits: { north: "guihe/guihexin", south: "guihe/jiusongjing" }
});
this.set_npc("npc/guihe/shiyuke", "npc/guihe/laosongweng", "npc/guihe/xunheren");
