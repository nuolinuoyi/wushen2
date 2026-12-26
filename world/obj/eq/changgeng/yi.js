/* 乘星衣（乘星套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "乘星衣", desc: "一件深黑色的夜行短衣，衣料极薄，抖开来竟像一片拢住的夜色，边角处隐着几粒银灰的星屑，走动时才闪一下。穿上它，衣摆扫过水面不湿，穿过灯下不惊风，人立在暗处，自己都快不记得自己站在哪里。衣襟内衬缝着一圈极细的银线，银线尽头收在领口，像一条把夜收拢在身上的索。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 22700, max_hp: 182000 };
this.group_name = "乘星";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 58, bj_per: 22, ds_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 25000 } : null); };