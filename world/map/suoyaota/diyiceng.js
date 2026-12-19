this.inherits(ROOM);
this.set({
    name: "第一层",
    desc: "塔内的第一层，四壁铸满了一排排铁栅栏，栅栏后头是黑漆漆的牢房，牢房里堆着早已风干的白骨。塔壁正中嵌着一块巨大的铜镜，镜面早已锈蚀，却仍模模糊糊映出人影——镜里的人影站着一动不动，把你身后的路挡得死死的。塔阶盘着塔壁往上绕，每一级台阶上都刻着一个符文，踩上去时符文会微微亮一下。",
    exits: { north: "suoyaota/dierceng", south: "suoyaota/tamen" }
});
this.set_npc("npc/suoyaota/tawei", "npc/suoyaota/qiuyou", "npc/suoyaota/qiuyou");
