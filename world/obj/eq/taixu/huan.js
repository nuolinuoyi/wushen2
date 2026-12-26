/* 太虚环（太虚套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "太虚环", desc: "一枚细得几乎看不见的素环，环身是一线白，白得发亮，亮得在暗处会自己浮起来一点微光。环上没有嵌任何东西，也没有刻任何纹，内圈却有一道细细的棱，戴上去，棱正贴着指节的骨缝，不磨人，只是偶尔轻轻一硌，硌得人心里一醒。据说这环是从太虚阙的某一面悬镜边缘取下来的一线镜光凝成的；戴上它，人说你看东西时会比别人多看清一层，也多看见一层别人看不见的东西——那多出来的一层，有时是一道破绽，有时只是一片什么都没有的空。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 19600, bj_per: 40 };
this.group_name = "太虚";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 86, bj_per: 34, mz_per: 28, hp_per: 22 } : (n >= 2 ? { gj: 64800 } : null); };
