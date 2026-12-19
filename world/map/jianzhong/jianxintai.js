this.inherits(ROOM);
this.set({
    name: "剑心台",
    desc: "剑林中段凸起一座圆形的石台，台面被剑气切出了密密的细纹，像水面上经久不散的涟漪。台心立着一柄完整的长剑，剑鞘与剑身都已和石台长成一体，剑柄上刻着两个被磨得只剩轮廓的字。台边倒着几具枯骨，骨节间还缠着早已朽烂的剑穗，每一具枯骨的手里，都还握着一柄指向石台的剑。",
    exits: { north: "jianzhong/zangjianku", south: "jianzhong/duanjianlin" }
});
this.set_npc("npc/jianzhong/jianwei", "npc/jianzhong/jianwei", "npc/jianzhong/canjianling");
