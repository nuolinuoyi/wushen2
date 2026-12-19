/* 天元衣（天元套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "天元衣", desc: "一件用星屑织成的深青长衣，衣料上每隔一寸便缀着一粒米大的碎星，走动时星光在衣褶里此起彼伏。穿上它，人像忽然被挪到了棋枰正中那一点上：四面八方都是空，心反倒静了下来。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 12000, max_hp: 96000 };
this.group_name = "天元";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 46, bj_per: 20, ds_per: 16, hp_per: 14 } : (n >= 2 ? { gj: 13400 } : null); };
