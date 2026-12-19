/* 朝阙衣（朝阙套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "朝阙衣", desc: "一件用旧乐官袍的革带与钟锦拼成的长衣，衣面是黯淡的玄青色，襟边绣着一圈早已辨不出名目的音律纹。穿上它，四周的喧闹会一层层退远，耳边只剩自己呼吸的节拍，稳稳的，一下不多一下不少。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 8800, max_hp: 70400 };
this.group_name = "朝阙";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 42, mz_per: 22, bj_per: 16, hp_per: 12 } : (n >= 2 ? { gj: 9900 } : null); };
