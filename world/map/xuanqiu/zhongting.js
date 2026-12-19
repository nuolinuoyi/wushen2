this.inherits(ROOM);
this.set({
    name: "书院中庭",
    desc: "一方青砖铺就的天井，院心一棵老梧桐，树干要三人才能合抱，树荫把半个天井都遮住了。廊下挂着历代山长的手书木牌。东侧一座三层藏书阁，窗格间隐约看得见书架；西侧是器阁，门缝里飘出机油与桐木的味道；北面那扇黑漆门后，便是山长室。",
    exits: { south: "xuanqiu/shuyuanmen", east: "xuanqiu/cangshuge", north: "xuanqiu/shanzhangshi", west: "xuanqiu/qige" }
});
this.no_fight = true;
