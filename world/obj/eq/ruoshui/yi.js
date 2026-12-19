/* 涤尘衣（涤尘套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "涤尘衣", desc: "一件以弱水沫子反复漂染过的青黑长衣，衣料很轻，走路时衣摆像水一样流淌。穿上它，身上总带着一点微微的凉意，心浮气躁时深吸一口气，那股凉便顺着喉咙滑下去，把翻上来的火气一点点压平。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 9700, max_hp: 77600 };
this.group_name = "涤尘";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 45, bj_per: 18, ds_per: 16, hp_per: 14 } : (n >= 2 ? { gj: 10900 } : null); };
