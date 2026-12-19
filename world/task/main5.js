/* 主线·第五卷「合道卷」—— 十二步，自四千一百级问心起，入天元局、观大冶、阅汗青、守长夜、过忘言、登天律台，终至五千级问心。 */
this.inherits(USERTASK);
this.id = "main5";

this.FB = function (id) {
    return function (me) { return me.query_temp("fbclear_" + id, 0) ? true : false; };
};

this.STEPS = [
    { /* 1 */
        t: "叩破四千一",
        d: "御虚卷终了，你在归墟的万盏灯前站了很久。抬头一看，天原来不是穹顶，是一张摊开的棋枰——纵横十九道，星子作子。要往天元处走，先得回叩玄台，过了这道四千一百级的问心。\n（等级达到 4100，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_4100") ? true : false; },
        r: function (me) {
            me.add_exp(750000000, 750000000);
            me.add_obj("st/xuanjing", 340);
            me.notify("<hiy>四千一，问心已破。修为、潜能各 +750000000，玄晶 ×340。</hiy>");
            me.notify("<wht>星子连成细线的地方，有一张摊开的棋枰在等人落子——「天元局」，以 cr tianyuan 可往。</wht>");
        }
    },
    { /* 2 */
        t: "入局天元",
        d: "天元局不是一间屋，是一整片夜空。星子悬在纵横十九道上，有的亮着，有的早被提走了，只余一个空交叉点。执子者·弈坐在天元那一点上，膝前两只棋罐都是空的——他说这一局下到一半，对手跑了，他在等一个肯坐下来把棋下完的人。\n（通关副本「天元局」：cr tianyuan）",
        c: this.FB("tianyuan"),
        r: function (me) {
            me.add_exp(2200000000, 2200000000);
            me.add_obj("st/wudaoshi", 6);
            me.notify("<hiy>天元局终，一子落定。修为、潜能各 +2200000000，悟道石 ×6。</hiy>");
        }
    },
    { /* 3 */
        t: "叩破四千三",
        d: "四千三百级。从天元局出来，你顺着棋枰边缘一道划痕一直走，走到尽头是一道向下吹的热风。棋局有终，炉火不终。回叩玄台，把这一问问心。\n（等级达到 4300，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_4300") ? true : false; },
        r: function (me) {
            me.add_exp(1100000000, 1100000000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>四千三，问心已过。修为、潜能各 +1100000000，悟道石 ×2。</hiy>");
            me.notify("<wht>热风尽头有一座山腹里烧着的老炉，炉心有人在敲一块旧铁——「大冶」，以 cr daye 可入。</wht>");
        }
    },
    { /* 4 */
        t: "观火大冶",
        d: "大冶是一口烧了不计年月的老炉。炉壁上密密层层的锤痕，是几千年来每个走过的人都留下的。炉心玄铁台上坐着大冶主·冶，赤着上身，肩背旧疤被火光照得发亮；他手里那柄锤起起落落，敲的不是兵器，是一块被敲得极薄的旧铁——他说，你身上总有一块骨头是硬的，要替你敲软。\n（通关副本「大冶」：cr daye）",
        c: this.FB("daye"),
        r: function (me) {
            me.add_exp(3300000000, 3300000000);
            me.add_obj("st/wudaoshi", 7);
            me.add_obj("st/xuanjing", 380);
            me.notify("<hiy>大冶炉心火退了一分。修为、潜能各 +3300000000，悟道石 ×7，玄晶 ×380。</hiy>");
        }
    },
    { /* 5 */
        t: "叩破四千五",
        d: "四千五百级。离开大冶时，你一身衣裳都是铁腥气。那一锤一锤敲下来，你渐渐听明白了：被敲软的不是骨头，是骨头里那点不肯认的硬。回叩玄台，把这一问问心。\n（等级达到 4500，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_4500") ? true : false; },
        r: function (me) {
            me.add_exp(1600000000, 1600000000);
            me.add_obj("st/wudaoshi", 3);
            me.notify("<hiy>四千五，问心已过。修为、潜能各 +1600000000，悟道石 ×3。</hiy>");
            me.notify("<wht>炉火退尽处是一道向下的石阶，阶底有极古的墨香透上来——「汗青」，以 cr hanqing 可入。</wht>");
        }
    },
    { /* 6 */
        t: "阅简汗青",
        d: "汗青是一座埋在时间底下的藏书洞。洞壁上用刀刻满了字，一层压一层；洞底一口墨池，平得像一面镜子，照不出人，只照得出字。汗青心石台上坐着删书人·删，膝前堆着刮下来的墨屑，已积了薄薄一层。他删了一辈子的竹简，删得极慢，也极稳；他说，史书是写给后人看的，与其叫后人误读，不如他替他们删干净。\n（通关副本「汗青」：cr hanqing）",
        c: this.FB("hanqing"),
        r: function (me) {
            me.add_exp(4500000000, 4500000000);
            me.add_obj("st/wudaoshi", 8);
            me.notify("<hiy>汗青墨池又平了一分。修为、潜能各 +4500000000，悟道石 ×8。</hiy>");
        }
    },
    { /* 7 */
        t: "叩破四千七",
        d: "四千七百级。从汗青出来，你袖口还沾着一点洗不掉的墨。删书人说的那些话，你越想越觉得不对：该删的从来不是写坏的那些字，是写字的人不肯认的那一笔。回叩玄台，把这一问问心。\n（等级达到 4700，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_4700") ? true : false; },
        r: function (me) {
            me.add_exp(2200000000, 2200000000);
            me.add_obj("st/xuanjing", 460);
            me.notify("<hiy>四千七，问心已过。修为、潜能各 +2200000000，玄晶 ×460。</hiy>");
            me.notify("<wht>藏书洞再往下是一条看不见尽头的黑夜长街，远处有更鼓一声一声地落——「长夜」，以 cr changye 可入。</wht>");
        }
    },
    { /* 8 */
        t: "守夜长夜",
        d: "长夜是一整条没有白天的青石街。天幕低得像被谁按下来的一块黑绸，街边灯火尽数熄着，只有极远处一点将亮未亮的光，像有人在天外举着一盏灯，举了很久没有放下。长夜心高台上站着长夜主·俟，广袖垂地，一手搁在几上那盏将尽的灯边替烛火挡风。他说他在长夜里等了很久，起初等天亮，后来等得久了，忘了在等什么。\n（通关副本「长夜」：cr changye）",
        c: this.FB("changye"),
        r: function (me) {
            me.add_exp(6200000000, 6200000000);
            me.add_obj("st/wudaoshi", 9);
            me.notify("<hiy>长夜尽头，那盏灯还未熄。修为、潜能各 +6200000000，悟道石 ×9。</hiy>");
        }
    },
    { /* 9 */
        t: "叩破四千九",
        d: "四千九百级。你从长夜走出来，身后那一点烛火始终没有灭。你忽然明白长夜主等的不是天亮，是等一个肯替他把那点灯拨亮的人。回叩玄台，把这一问问心。\n（等级达到 4900，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_4900") ? true : false; },
        r: function (me) {
            me.add_exp(3000000000, 3000000000);
            me.add_obj("st/wudaoshi", 4);
            me.notify("<hiy>四千九，问心已过。修为、潜能各 +3000000000，悟道石 ×4。</hiy>");
            me.notify("<wht>烛火照见的前方是一片不分光暗的灰白，灰白里立着一道无字石门——「忘言」，以 cr wangyan 可入。</wht>");
        }
    },
    { /* 10 */
        t: "止水忘言",
        d: "忘言是人间所有「说不出口的话」最后落成的地方。灰白里一道石门，门后长廊坐着许多读经的人，人人都在读，却听不见一句诵声。止水台上那池水不映人，连落花飘到水面也不浮不沉。忘言心无字石上坐着忘言主·默，一双手平放在膝上，掌心朝上，空空如也——他早就不说了，也不听，只替人把满肚子的话一字一字咽回去。\n（通关副本「忘言」：cr wangyan）",
        c: this.FB("wangyan"),
        r: function (me) {
            me.add_exp(8500000000, 8500000000);
            me.add_obj("st/wudaoshi", 10);
            me.add_obj("st/xuanjing", 600);
            me.notify("<hiy>忘言心石温了一温。修为、潜能各 +8500000000，悟道石 ×10，玄晶 ×600。</hiy>");
            me.notify("<wht>灰白褪尽处，一座极高的青石台拔地而起，四十九级阶上刻满条文——「天律台」，以 cr tianlv 可入。</wht>");
        }
    },
    { /* 11 */
        t: "登台天律",
        d: "天律台有四十九级青石阶，每一级刻着一条「当如何、不当如何」，是这方天地未开之前就先替它写好的规矩。台顶悬着一杆极长的秤，秤钩空着，秤砣垂着，风吹不动。天律主·衡一手按着秤杆立在合道心，他不问你杀了多少、救了多少，只问一句：你这一路走上来，可曾有一条规矩，是你自己立给自己守的？\n（通关副本「天律台」：cr tianlv）",
        c: this.FB("tianlv"),
        r: function (me) {
            me.add_exp(11000000000, 11000000000);
            me.add_obj("st/wudaoshi", 12);
            me.notify("<hiy>天律台秤杆归正。修为、潜能各 +11000000000，悟道石 ×12。</hiy>");
            me.notify("<wht>天律主方才那一问，不必答给他听——回叩玄台，以 tupo 叩破最后一道五千问心，自问自答。</wht>");
        }
    },
    { /* 12 */
        t: "叩破五千",
        d: "五千级。天律台的四十九级石阶走完了，秤杆归了正，你却发觉这杆秤从头到尾只称过一样东西——你自己立给自己的规矩。合道的路不在台上，在心里那一点不偏不倚。回叩玄台，以 tupo 答完这一问，合道一卷便算走到了头。\n（等级达到 5000，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_5000") ? true : false; },
        r: function (me) {
            me.add_exp(4200000000, 4200000000);
            me.add_obj("st/xuanjing", 1000);
            me.add_obj("st/wudaoshi", 14);
            me.add_title("合道者", "main5");
            me.notify("<hio>合道卷毕，合道之名归你。修为、潜能各 +4200000000，玄晶 ×1000，悟道石 ×14。</hio>");
            me.notify("<wht>五千级之上，天外还有一问鼎之境，传说要到六千级之上，才见得到那一卷的扉页——往下走，路还长着。</wht>");
        }
    }
];

this.create("task/main5");

this.query_title = function (me) {
    var cur = me.query_temp("main5_step", 1);
    if (cur > this.STEPS.length) return "合道卷·终";
    return "合道卷（" + cur + "/" + this.STEPS.length + "）· " + this.STEPS[cur - 1].t;
};

this.query_desc = function (me) {
    var cur = me.query_temp("main5_step", 1);
    if (cur > this.STEPS.length) return "合道一卷已终。问鼎之境的门槛还在更高处，等一个肯再往上走的人。";
    return this.STEPS[cur - 1].d;
};

this.query_state = function (me) {
    if (me.query_temp("main4_step", 1) < 13) return 0;
    var cur = me.query_temp("main5_step", 1);
    if (cur > this.STEPS.length) return 3;
    if (this.STEPS[cur - 1].c.call(this, me)) return 2;
    return 1;
};

this.on_finish = function (me) {
    if (me.query_temp("main4_step", 1) < 13) return false;
    var cur = me.query_temp("main5_step", 1);
    if (cur > this.STEPS.length) return false;
    var st = this.STEPS[cur - 1];
    if (!st.c.call(this, me)) return false;
    me.set_temp("main5_step", cur + 1);
    st.r.call(this, me);
    return true;
};