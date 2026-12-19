/* 采药履（悬圃套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "采药履", desc: "一双厚底藤鞋，鞋帮里垫着晒干的草叶。踩在碎石上稳稳当当，走山路走上一整日，脚心也不觉得冷。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 2450, zj: 1650 };
this.group_name = "悬圃";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 28, hp_per: 14, fy_per: 14, ds_per: 10 } : (n >= 2 ? { fy: 5200 } : null); };
