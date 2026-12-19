/* 定潮棍（沉钟套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "定潮棍", desc: "一根沉钟铜铸成的短棍，棍身一圈圈绕着水波纹。握久了掌心会觉得凉，可一旦握出汗来，棍身上的波纹便像活了一样缓缓转动。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.CLUB });
this.grade = 5;
this.prop = { gj: 2200, mz: 1100 };
this.group_name = "沉钟";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, fy_per: 14, hp_per: 10, zj_per: 8 } : (n >= 2 ? { fy: 2100 } : null); };
