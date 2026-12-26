/* 万仞衣（万仞套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "万仞衣", desc: "一件灰褐色的硬布短袍，布料粗粝厚实，肩头与手肘处各加了一层石粉和过的硬麻，摸上去像磨过的岩面。袍角磨得起了毛，却一点没破，是常年贴着石壁攀爬蹭出来的样子。穿在身上，山风再大也被挡在外头，人在栈道上反而站得比不穿时更稳；袍里缝着一根极细的旧绳，绳头打着死结，是当年攀壁的人给自己系过的。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 30200, max_hp: 243400 };
this.group_name = "万仞";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 66, bj_per: 26, mz_per: 20, hp_per: 16 } : (n >= 2 ? { gj: 33400 } : null); };