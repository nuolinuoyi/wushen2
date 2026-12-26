/* 拾烬衣（拾烬套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "拾烬衣", desc: "一件厚布里子的短褐，颜色被灰浸成了灰白，襟口和袖口都滚着细麻的边，边上的针脚被磨得发毛，却没有一处开线。短褐里子缝着十几个极小的暗袋，袋口朝下，每个袋里都垫着一撮星烬，走起路来沙沙作响，像衣裳自己在低声说话。穿着它站在灰里，一整片原上的凉意都透不进来；靠火近了，暗袋里的星烬会微微发暖，暖得刚好贴在心口那一圈，不烫人，也不叫人想脱。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 36000, max_hp: 288000 };
this.group_name = "拾烬";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 72, bj_per: 28, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 39700 } : null); };
