/* 开炉衣（开炉套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "开炉衣", desc: "一件火鼠皮衬里的短衣，外面罩着一层浇过铜汁的细麻，麻线上凝着细碎的铜珠，走动时叮叮作响。穿上它，炉火燎不到内里，反觉得那些扑面的热气都成了暖身的。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 7300, max_hp: 58400 };
this.group_name = "开炉";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 38, bj_per: 16, add_bjsh_per: 10, hp_per: 12 } : (n >= 2 ? { gj: 8200 } : null); };
