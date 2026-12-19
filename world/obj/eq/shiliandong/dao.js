/* 试炼刃（试炼套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "试炼刃", desc: "赤梧山试炼洞口供弟子试刀用的阔刃，刃口被千百次劈砍磨出细细的缺口，却依旧赤红如新。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 2;
this.prop = { gj: 812, mz: 406 };
this.group_name = "试炼";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, fy_per: 8 } : (n >= 2 ? { gj: 160 } : null); };
