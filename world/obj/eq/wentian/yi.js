/* 问天衣（问天套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "问天衣", desc: "素白的长衣，衣摆沾着常年登阶扬起的灰。衣裳很轻，走起路来像有人替你托着肘，一步踏出比平常远三分。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 1650, max_hp: 13200 };
this.group_name = "问天";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 24, mz_per: 16, bj_per: 12, hp_per: 10 } : (n >= 2 ? { gj: 3600 } : null); };
