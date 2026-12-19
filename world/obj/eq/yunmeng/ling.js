/* 梦泽铃（梦泽套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "只", name: "梦泽铃", desc: "一只系着雾色丝绦的小铜铃，铃舌是一粒磨圆的白色莲实。轻轻一晃，铃声闷闷的，听久了眼皮会发沉，敌手闻声便觉四周雾起、脚下无路。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.THROWING });
this.grade = 6;
this.prop = { gj: 4100, mz: 2050 };
this.group_name = "梦泽";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 26, mz_per: 20, bj_per: 14, ds_per: 10 } : (n >= 2 ? { gj: 4500 } : null); };
