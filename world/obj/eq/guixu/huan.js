/* 归真环（归真套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "归真环", desc: "一枚用熄灯的灯座熔铸而成的指环，玄黑无光，内壁却刻着极细的一圈小字，每一个字都像一个人的名字，读久了会发觉自己认得其中几个，又好像一个都不认得。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 3600, bj_per: 22 };
this.group_name = "归真";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 48, bj_per: 20, mz_per: 22, hp_per: 15 } : (n >= 2 ? { gj: 12200 } : null); };
