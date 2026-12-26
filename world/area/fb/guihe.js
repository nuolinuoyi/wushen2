/* 副本 v0.7：归鹤岭（6450–6600） */
this.inherits(AREA);
this.set({
    id: "guihe", name: "归鹤岭", first: "guihe/heqipo", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 1430000000000, pot: 1430000000000, score: 100, room_path: "guihe/", ss_title: "归鹤",
    desc: "白露汀的水雾越来越薄，再往前走，地势一点点抬起来，抬成一条又长又窄的山脊。山脊上没有汀上的湿气，风是干的，干得有一点松脂的味道。脊顶生着几株老松，松干扭着长，树皮裂成一片片鱼鳞似的纹，松针却绿得发沉。每年秋深，总有一群白鹤从北边飞回来，绕着松顶盘旋三圈，稳稳落定，收翅，低头，一歇就是一整个冬天。岭上石径被踩得很实，路旁隔三岔五插着一根竹竿，竿头系着旧铃铛，风一吹，铃铛便响一声，声音极轻，轻得像鹤收翅时那一下。",
    drops: ["book/book#guihe_zhang", "eq/guihe/zhang", "eq/guihe/yi", "eq/guihe/xue", "eq/guihe/huan", "res/guihe_ling", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "鹤栖坡", id: "guihe/heqipo", p: [0, 3], exits: ["n"] },
    { n: "旧松径", id: "guihe/jiusongjing", p: [0, 2], exits: ["n", "s"] },
    { n: "振羽台", id: "guihe/zhenyutai", p: [0, 1], exits: ["n", "s"] },
    { n: "归鹤心", id: "guihe/guihexin", p: [0, 0], exits: [] }
];
