/* 星罗针匣（观星套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "只", name: "星罗针匣", desc: "一只乌木针匣，匣盖内刻着纵横十九道。匣中细针根根冷白，针尾各有一点暗银小星，取针时指尖会沾上一点淡淡的铁腥气。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.THROWING });
this.grade = 5;
this.prop = { gj: 2500, mz: 1250 };
this.group_name = "观星";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 20, mz_per: 16, bj_per: 10, ds_per: 8 } : (n >= 2 ? { gj: 2400 } : null); };
