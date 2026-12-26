/* 万仞枪（万仞套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "万仞枪", desc: "一杆通体乌青的长枪，枪杆是整根老铁木削成的，沉得压手，杆身刻着几道极细的石纹，摸上去微微发涩，像是把绝壁上的纹路拓下来刻上去的。枪尖不亮，是那种被云气养久了的青黑，看久了才发觉，刃口薄得透光。枪缨早已朽烂，只在枪头下留着一圈磨圆的旧绳痕，那是很多年前某个凿壁的人系上去的，绳没了，痕还在。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.STAFF });
this.grade = 6;
this.prop = { gj: 30200, mz: 15100 };
this.group_name = "万仞";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 66, bj_per: 26, mz_per: 20, hp_per: 16 } : (n >= 2 ? { gj: 33400 } : null); };