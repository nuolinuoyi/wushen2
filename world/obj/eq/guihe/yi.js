/* 归鹤衣（归鹤套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "归鹤衣", desc: "一件松青色长袍，料子是粗棉混着羽绒絮压成的，轻得抓在手里像抓着一把干松针，穿在身上却格外挡风。袍子肩头与肘弯各缀着一小片羽纹补丁，补丁的针脚又细又密，一看就是补了很多回的耐心。衣襟内侧垂着一根细骨哨，哨子用一根白线拴着，走动时也不响，得凑到嘴边用力吹，才发出一声极轻极长的哨音。穿着它站在岭上，山风再大也只是掀起袍角；袖口那一圈绒毛被风吹得朝北倒，像总有一只鹤要从袖子里飞出去。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 48300, max_hp: 386400 };
this.group_name = "归鹤";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 78, bj_per: 30, mz_per: 24, hp_per: 20 } : (n >= 2 ? { gj: 53300 } : null); };
