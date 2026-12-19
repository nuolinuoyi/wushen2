/* 悬圃衣（悬圃套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "悬圃衣", desc: "一件用古藤纤维织成的软甲，青中带褐，甲面细看全是交叉的藤纹。刀剑砍上去只留一道白痕，缺口处过一会儿便自己合拢了。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 2450, max_hp: 19600 };
this.group_name = "悬圃";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 28, hp_per: 14, fy_per: 14, ds_per: 10 } : (n >= 2 ? { fy: 5200 } : null); };
