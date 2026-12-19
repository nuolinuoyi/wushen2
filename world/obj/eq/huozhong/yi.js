/* 烬余甲（劫火套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "烬余甲", desc: "一片片余炭黑甲用烧融的红铜缀成，甲叶之间的缝隙里还嵌着没熄的暗红。穿上它走在风里，背脊上一直暖着。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 1450, max_hp: 11600 };
this.group_name = "劫火";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 22, bj_per: 12, hp_per: 10, fy_per: 10 } : (n >= 2 ? { gj: 3200 } : null); };
