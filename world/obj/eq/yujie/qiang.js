/* 阙影枪（玉阙套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "杆", name: "阙影枪", desc: "玉阶守俑手中那杆长枪的影子凝成的实体。枪身青黑，不见雕饰，只在枪缨处系着一小绺褪了色的宫绦，挥动时带起一线冷白的残光，像有人提灯从长阶上走过。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.STAFF });
this.grade = 5;
this.prop = { gj: 1600, mz: 800 };
this.group_name = "玉阙";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 19, mz_per: 14, bj_per: 8, fy_per: 10 } : (n >= 2 ? { gj: 1600 } : null); };
