/* 同袍衣（同袍套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "同袍衣", desc: "一件灰黄色的粗布战衣，衣面没有甲片，只在肩头与胸口各缝了一层加厚的粗布，针脚密而稳，看得出缝它的人手上极有分寸。布面被沙磨得发毛，摸上去却厚实暖和，穿在身上不显眼，往风沙里一站，颜色竟与关墙融在一处。衣里衬着一层更旧的布，旧布上还依稀能辨出另一件衣的领口，像是一件拆了又缝进来的旧袍。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 24400, max_hp: 195800 };
this.group_name = "同袍";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 60, bj_per: 22, fy_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 26900 } : null); };