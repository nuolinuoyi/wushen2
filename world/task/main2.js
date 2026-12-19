/* 主线·第二卷「凝真卷」—— 十三步，自问天崖顶的千级问心起，至问天古道的两千级问心止。
   进度存于 temp.main2_step（1..13；14 表示已竟全功）。需先完成第一卷「问天九叩」（main_step>=19）。 */
this.inherits(USERTASK);
this.id = "main2";

this.FB = function (id) {
    return function (me) { return me.query_temp("fbclear_" + id, 0) ? true : false; };
};

this.STEPS = [
    { /* 1 */
        t: "叩破千级",
        d: "问天崖的劫云散尽，你站在崖边，忽然发觉脚下的路并没有到头——云层之下，还有更高处。只是要往上走，先得亲手叩破这第一千级问心：回青芜镇叩玄台，以 tupo 开启问心试炼。\n（等级达到 1000，并在叩玄台完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_1000") ? true : false; },
        r: function (me) {
            me.add_exp(8000000, 8000000);
            me.add_obj("st/xuanjing", 100);
            me.notify("<hiy>千级问心已破。修为、潜能各 +8000000，玄晶 ×100。</hiy>");
            me.notify("<wht>你听见云层之上传来隐约的钟磬声。玄都内城的玉阶并未随外城一起陷落，它悬在原地，等着下一位敢踏上去的人——以 cr yujie 可入「玉阙崩阶」。</wht>");
        }
    },
    { /* 2 */
        t: "玉阙崩阶",
        d: "玄都内城的白玉阶从中折断，上半截却悬在原处不肯落地。阶上守俑仍按着当年的班次站列，朝堂里那位没有脸的朝臣，还在一遍遍替谁上着那场没散完的朝。\n（通关副本「玉阙崩阶」：cr yujie）",
        c: this.FB("yujie"),
        r: function (me) {
            me.add_exp(20000000, 20000000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>玉阶重光。修为、潜能各 +20000000，悟道石 ×2。</hiy>");
        }
    },
    { /* 3 */
        t: "叩破千一",
        d: "一千一百级。玉阶上的朝仪散了，你心里却多出一层从没有过的东西——不是怕，是疑。疑心一起，心魔便至。回叩玄台问心。\n（等级达到 1100，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_1100") ? true : false; },
        r: function (me) {
            me.add_exp(8000000, 8000000);
            me.add_obj("st/wudaoshi", 1);
            me.notify("<hiy>疑心已定。修为、潜能各 +8000000，悟道石 +1。</hiy>");
        }
    },
    { /* 4 */
        t: "西苑荒圃",
        d: "玄都内城西侧是一片旧朝药圃，三百年没人打理，药草自己长，长成了一座会呼吸的园子。园深处那位司药女官还守着她的药炉，她总说，这一炉药还差一味药引。\n（通关副本「西苑荒圃」：cr xiyuan）",
        c: this.FB("xiyuan"),
        r: function (me) {
            me.add_exp(40000000, 40000000);
            me.add_obj("book/book#liuxing_zhuiyue_zhen");
            me.notify("<hiy>荒圃药歇。修为、潜能各 +40000000，并得《流星追月针》秘籍一册。</hiy>");
        }
    },
    { /* 5 */
        t: "叩破千三",
        d: "一千三百级。药香散尽，味蕾上只剩一点回甘——你忽然明白，那些年在青芜镇、在荒祠、在古道上的每一次磕碰，咽下去都是养人的。带着这份明白，去叩问心。\n（等级达到 1300，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_1300") ? true : false; },
        r: function (me) {
            me.add_exp(15000000, 15000000);
            me.add_obj("st/xuanjing", 150);
            me.notify("<hiy>千三问心已过。修为、潜能各 +15000000，玄晶 ×150。</hiy>");
        }
    },
    { /* 6 */
        t: "碧水沉钟",
        d: "碧水湖心原悬着一口三丈铜钟，旧朝最后一位守钟人以自己的名字抵了钟的声。如今钟哑了，湖也哑了，只有湖底深处隔几日传出的三声闷响，提醒着岸上的人：那位还守在那儿。\n（通关副本「碧水沉钟」：cr bishui）",
        c: this.FB("bishui"),
        r: function (me) {
            me.add_exp(70000000, 70000000);
            me.add_obj("st/wudaoshi", 3);
            me.notify("<hiy>沉钟归寂。修为、潜能各 +70000000，悟道石 ×3。</hiy>");
        }
    },
    { /* 7 */
        t: "叩破千五",
        d: "一千五百级。走到这一步，你手里的招式已经不再是「学来的」，而是「长出来的」。可越往上，心里那点「我为什么要走这条路」的声音就越清楚。回问心台，把这句问话当面答了。\n（等级达到 1500，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_1500") ? true : false; },
        r: function (me) {
            me.add_exp(25000000, 25000000);
            me.add_temp("gongji", 2000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>千五问心已过。修为、潜能各 +25000000，悟道石 ×2；宗门声望随之日隆。</hiy>");
        }
    },
    { /* 8 */
        t: "白露观星台",
        d: "玄都内城最高处是一座观星台，台上嵌着一面巨大的青铜星图。星图上的星子几百年来一颗颗少下去，守台的那位星官却一点也不急——他说星子不是掉了，是被他收进了袖子里。\n（通关副本「白露观星台」：cr guanxing）",
        c: this.FB("guanxing"),
        r: function (me) {
            me.add_exp(100000000, 100000000);
            me.add_obj("st/xuanjing", 200);
            me.add_obj("st/wudaoshi", 3);
            me.notify("<hiy>星图复明。修为、潜能各 +100000000，玄晶 ×200，悟道石 ×3。</hiy>");
        }
    },
    { /* 9 */
        t: "叩破千七",
        d: "一千七百级。观星台上你看了很久的天，终于明白那位星官为什么要把星子一颗颗摘下来——他不是在偷，是在替谁数着，还差几颗才够。带着这个念头，去叩问心。\n（等级达到 1700，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_1700") ? true : false; },
        r: function (me) {
            me.add_exp(40000000, 40000000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>千七问心已过。修为、潜能各 +40000000，悟道石 ×2。</hiy>");
        }
    },
    { /* 10 */
        t: "劫火废京",
        d: "玄都内城最深处是一座被天火烧了四十九日的旧京。城没凉透：灰里埋着余烬，桥下河床烧成了一层白灰，宫门烧得只剩一截门轴。门前站着一个由灰与火拼成的人影，他说这把火够长了，你若能拿走，京城便还你。\n（通关副本「劫火废京」：cr huozhong）",
        c: this.FB("huozhong"),
        r: function (me) {
            me.add_exp(160000000, 160000000);
            me.add_obj("st/wudaoshi", 4);
            me.notify("<hiy>劫火已收。修为、潜能各 +160000000，悟道石 ×4。</hiy>");
        }
    },
    { /* 11 */
        t: "叩破千九",
        d: "一千九百级。京城还给了你，你却觉得心里空了一块——不是失去了什么，是知道自己接下来要走的那条路，只能一个人走。回叩玄台，把这份空落落问个明白。\n（等级达到 1900，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_1900") ? true : false; },
        r: function (me) {
            me.add_exp(60000000, 60000000);
            me.add_obj("st/xuanjing", 300);
            me.notify("<hiy>千九问心已过。修为、潜能各 +60000000，玄晶 ×300。</hiy>");
        }
    },
    { /* 12 */
        t: "问天古道",
        d: "玄都废墟以北，一条青石古道贴着山脊盘旋而上，越往上石阶越少，后来只剩云托着脚。走到尽头是一块极平的青石台，台上坐着一个人，眉眼与你七分相似，正等你走上去替他把剩下的问题问完。\n（通关副本「问天古道」：cr wentianlu）",
        c: this.FB("wentianlu"),
        r: function (me) {
            me.add_exp(240000000, 240000000);
            me.add_obj("st/wudaoshi", 5);
            me.notify("<hiy>问天古道已通。修为、潜能各 +240000000，悟道石 ×5。</hiy>");
        }
    },
    { /* 13 */
        t: "叩破两千",
        d: "两千级。你从问天台上走下来，回望来路，云海已经把石阶盖住了。最后一道问心不在台上，在你自己心里——回叩玄台，以 tupo 答完这一问，凝真一卷便算走到头了。\n（等级达到 2000，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_2000") ? true : false; },
        r: function (me) {
            me.add_exp(100000000, 100000000);
            me.add_obj("st/xuanjing", 500);
            me.add_obj("st/wudaoshi", 5);
            me.add_title("问鼎者", "main2");
            me.notify("<hio>凝真卷毕，问鼎之名归你。修为、潜能各 +100000000，玄晶 ×500，悟道石 ×5。</hio>");
            me.notify("<wht>两千级之后的路，已不在这卷书里。问天古道上那道执念尚未散，传说它手里攥着两卷红品真典——只是肯不肯给，得看你的缘分与火候。</wht>");
        }
    }
];

this.create("task/main2");

this.query_title = function (me) {
    var cur = me.query_temp("main2_step", 1);
    if (cur > this.STEPS.length) return "凝真卷·终";
    return "凝真卷（" + cur + "/" + this.STEPS.length + "）· " + this.STEPS[cur - 1].t;
};

this.query_desc = function (me) {
    var cur = me.query_temp("main2_step", 1);
    if (cur > this.STEPS.length) return "凝真一卷已终。玄都的天很高，再往上的路，留给后面的卷册去写。";
    return this.STEPS[cur - 1].d;
};

this.query_state = function (me) {
    var mainStep = me.query_temp("main_step", 1);
    if (mainStep <= 18) return 0;
    var cur = me.query_temp("main2_step", 1);
    if (cur > this.STEPS.length) return 3;
    if (this.STEPS[cur - 1].c.call(this, me)) return 2;
    return 1;
};

this.on_finish = function (me) {
    if (me.query_temp("main_step", 1) <= 18) return false;
    var cur = me.query_temp("main2_step", 1);
    if (cur > this.STEPS.length) return false;
    var st = this.STEPS[cur - 1];
    if (!st.c.call(this, me)) return false;
    me.set_temp("main2_step", cur + 1);
    st.r.call(this, me);
    return true;
};
