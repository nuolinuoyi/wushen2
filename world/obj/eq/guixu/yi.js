/* 归真衣（归真套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "归真衣", desc: "一件用万灯廊熄灭的灯纱缝成的玄色长袍，纱料极薄，层层叠叠却比甲胄还压得住风寒。穿上它，身后仿佛有千千万万盏灯的微光齐齐送过来，明明四下再黑，也觉得身上有一层淡淡的暖。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 10800, max_hp: 86400 };
this.group_name = "归真";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 48, bj_per: 20, mz_per: 22, hp_per: 15 } : (n >= 2 ? { gj: 12200 } : null); };
