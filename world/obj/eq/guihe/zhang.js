/* 归鹤套（归鹤套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "归鹤套", desc: "一双极薄的掌套，只包住掌心与虎口，露着十指；料子是拿老鹤换下来的羽管剖开、抽丝、捻线织成的，白里透青，织纹像一排排收拢的翅羽。掌套内侧各缝着一层细密的软绒，握拳时绒贴着掌心，松开时绒又自己弹开，一点也不闷手。戴上它，出手时指尖会带起一点极轻的破空声，声音不像拳头，倒像有什么东西在很远的松林中抖了一下翅膀。练久了，掌套掌心那两处会被磨出一小块暗色的茧印，印子越深，出掌越静。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.NONE });
this.grade = 6;
this.prop = { gj: 48300, mz: 24150 };
this.group_name = "归鹤";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 78, bj_per: 30, mz_per: 24, hp_per: 20 } : (n >= 2 ? { gj: 53300 } : null); };
