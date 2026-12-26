/* 长庚针（乘星套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "长庚针", desc: "一束收在乌木针匣里的细针，针身银灰，细得几乎看不见，针尖却各有一点极亮的光，像星子落进了针眼里。取一枚夹在指间，不觉得沉，只觉指尖微微发凉，凉意顺着指根往上走，走到腕上便停住——像有什么东西在等着被放出去。针匣底衬着一层黑绒，绒上密密麻麻扎着旧针孔，有些孔比别处深，是早年间使针的人练到极处，一针下去连绒带木都穿过了。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.THROWING });
this.grade = 6;
this.prop = { gj: 22700, mz: 11350 };
this.group_name = "乘星";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 58, bj_per: 22, ds_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 25000 } : null); };