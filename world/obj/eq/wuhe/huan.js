/* 无何环（无何套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "无何环", desc: "一枚极简的素环，环身没有纹，没有字，也没有一丝多余的弧度，光得能照见人。戴在指上，指节的感觉会变得奇怪：明明戴着，却常常忘了它还戴着；抬手一看，它又好好地在那儿。环身摸上去永远是微凉的，凉得让人清醒；据说这环里封着一小口无何乡的空井，井里没有水，只有一点极轻的吸力，把戴它的人身上那些多余的重量一点一点吸走——有了它，走上很长的路也不觉得沉，只是一路走一路轻，轻到最后，连名字都快要想不起来了。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 17800, bj_per: 39 };
this.group_name = "无何";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 82, bj_per: 32, mz_per: 26, hp_per: 20 } : (n >= 2 ? { gj: 58800 } : null); };
