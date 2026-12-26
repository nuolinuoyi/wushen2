/* 照胆环（照胆套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "照胆环", desc: "一枚以镜台碎铜磨成的小环，环面斑驳，半圈亮半圈暗，亮处能照出指腹的纹路，暗处却像蒙着一层永远擦不掉的旧雾。戴在手上转一转，亮的那半圈总在不经意间转到手背朝外，让旁人一眼就看得见。夜里对着灯看，环内会隐隐映出一张模糊的脸，看得久了，那张脸似乎是你的，又似乎不是。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 8700, bj_per: 32 };
this.group_name = "照胆";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 62, bj_per: 24, mz_per: 20, hp_per: 15 } : (n >= 2 ? { gj: 28900 } : null); };