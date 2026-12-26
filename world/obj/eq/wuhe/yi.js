/* 无何衣（无何套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "无何衣", desc: "一件说不清颜色的长衫，站在亮处是浅灰，站在暗处又成了淡白，怎么穿都不扎眼，怎么脱也找不着它一开始放在哪儿。料子极滑，轻薄得几乎没有分量，垂在身上像一层将散未散的雾，抬手时袖口飘起来，飘得极慢。衫子的内衬缝着一圈极细的暗线，线里没有夹任何东西，可穿着一久，人心里那些纷乱的念头会一点一点往下沉，沉到后来，连怕也懒得怕了。无何乡里走一圈，别处的衣裳都会沾上空白，这衫子却什么也沾不上，走回来还是原样。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 53300, max_hp: 426400 };
this.group_name = "无何";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 82, bj_per: 32, mz_per: 26, hp_per: 20 } : (n >= 2 ? { gj: 58800 } : null); };
