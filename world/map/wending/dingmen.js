this.inherits(ROOM);
this.set({
    name: "鼎门",
    desc: "九尊无耳青铜大鼎排成一道门，鼎高过人，鼎身铸着极古的云雷纹，纹路被铜锈吃去大半，仍能看出铸鼎时一丝不苟的手艺。每尊鼎里都空着，却不知为何始终微微温热，手背贴上去，能觉出一层细细的潮气在鼎腹里流动。九鼎之间的石道上铺着青石，石面磨得很光，被千万双脚踏过，石缝里嵌着细细的铜屑，风一吹便轻轻亮一下。最外侧那尊鼎的鼎足上系着一根褪色的红绳，绳上串着一枚磨圆的旧铜钱，绳头已经毛了，铜钱却还亮着，像是每天都有人顺手把它擦一遍。",
    exits: { north: "wending/jiudingjie" }
});
this.set_npc("npc/wending/siding", "npc/wending/siding", "npc/wending/siding");