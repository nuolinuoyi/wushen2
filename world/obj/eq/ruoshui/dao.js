/* 涤尘刀（涤尘套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "涤尘刀", desc: "一把刀身极薄的长刀，刃口泛着水光似的青黑色，薄得几乎透亮。刀柄用沉水木制成，入手微凉，握着它时，脑子里那些纷杂的念头会一层层沉淀下去，像被一捧清水从头浇过，只剩刀尖对着的那一件事。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 6;
this.prop = { gj: 9700, mz: 4850 };
this.group_name = "涤尘";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 45, bj_per: 18, ds_per: 16, hp_per: 14 } : (n >= 2 ? { gj: 10900 } : null); };
