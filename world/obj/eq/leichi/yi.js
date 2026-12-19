/* 雷纹袍（司雷套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "雷纹袍", desc: "深青色的厚布袍，衣襟上绣着一圈圈暗银色的雷纹。雷雨天站在旷野里，袍上的银纹会自己亮起来，把落向你的那一道光引去别处。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 2250, max_hp: 18000 };
this.group_name = "司雷";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 28, bj_per: 16, add_bjsh_per: 10, hp_per: 10 } : (n >= 2 ? { gj: 5000 } : null); };
