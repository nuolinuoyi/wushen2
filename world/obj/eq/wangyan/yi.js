/* 忘言衣（忘言套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "忘言衣", desc: "一件洗得发白的旧衣，衣上没有花纹，也没有笔墨，空荡荡的，反倒叫穿的人心里踏实。衣料里絮着一层极轻的软絮，贴身穿久了，会觉得自己说话的声音都轻下来，很多本要脱口的话，想想，也就咽回去了。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 17400, max_hp: 139200 };
this.group_name = "忘言";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 54, bj_per: 22, mz_per: 18, hp_per: 15 } : (n >= 2 ? { gj: 19000 } : null); };
