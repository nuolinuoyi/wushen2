/* 万仞履（万仞套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "万仞履", desc: "一双厚底的攀山布靴，靴底纳得极硬，靴帮上嵌着一圈磨薄的石片，踩在碎石上不硌脚，踏在陡壁上不打滑。靴口用旧麻绳系着，绳尾已经磨散，散开的麻丝像两小撮灰白的短须。穿着它站在栈道上，脚跟能稳稳吃住石面，风从崖下往上卷，卷不动脚底那一点扎实的分量。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 15100, zj: 10000 };
this.group_name = "万仞";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 66, bj_per: 26, mz_per: 20, hp_per: 16 } : (n >= 2 ? { gj: 33400 } : null); };