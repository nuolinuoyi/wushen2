this.inherits(ROOM);
this.set({
    name: "池心",
    desc: "铁堤到了这里断在一方浸在水里的黑石面前。黑石四周围着一圈暗红的水，水面上浮着一层薄膜似的电光，一明一灭，照得石面忽青忽白。黑石上插着一柄断了半截的旧旗，旗杆是暗红的，旗面早烂尽了，只余几缕丝线挂在杆头，一颤一颤地指向池水中央那片最黑、也最静的地方。",
    exits: { north: "leichi/leiyan", south: "leichi/tiedi" }
});
this.set_npc("npc/leichi/chili", "npc/leichi/chili", "npc/leichi/leizu");
