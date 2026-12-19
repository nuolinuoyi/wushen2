/* 主线·第四卷「御虚卷」—— 十二步，自三千一百级问心起，出渡虚台、泛槎墟海、开炉昆吾、晞发扶桑、朝阙钧天、涤尘弱水、归真归墟，终至四千级问心。 */
this.inherits(USERTASK);
this.id = "main4";

this.FB = function (id) {
    return function (me) { return me.query_temp("fbclear_" + id, 0) ? true : false; };
};

this.STEPS = [
    { /* 1 */
        t: "叩破三千一",
        d: "渡虚卷终了，你在云海之上站了很久。太始留下的那句话还在耳边响：能接印的人，才配看那两卷红品真典。可要往更高处走，先得回叩玄台过了这道三千一百级的问心。\n（等级达到 3100，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_3100") ? true : false; },
        r: function (me) {
            me.add_exp(550000000, 550000000);
            me.add_obj("st/xuanjing", 300);
            me.notify("<hiy>三千一，问心已破。修为、潜能各 +550000000，玄晶 ×300。</hiy>");
            me.notify("<wht>云海尽头传来咸潮的气味，水天相接处浮着一片墟落——「墟海」，以 cr xuhai 可往。</wht>");
        }
    },
    { /* 2 */
        t: "泛槎墟海",
        d: "渡虚台再往上，云海就成了咸海。海面上漂着无数木筏，是几千年来走到此处的人各自扎的筏，漂散了大半，只剩下桅木半沉、篙头生苔。海心坐着槎主漂，他守着一只半截的破筏，问每一个上筏的人：「你这条筏，载得动几个人？」\n（通关副本「墟海」：cr xuhai）",
        c: this.FB("xuhai"),
        r: function (me) {
            me.add_exp(1600000000, 1600000000);
            me.add_obj("st/wudaoshi", 6);
            me.notify("<hiy>墟海已渡。修为、潜能各 +1600000000，悟道石 ×6。</hiy>");
        }
    },
    { /* 3 */
        t: "叩破三千三",
        d: "三千三级。从墟海下来，你鞋底沾着一层细盐。海上的筏让你想明白了一件事：这条路上你并不是一个人走过来的，只是他们没陪你走到最后。回叩玄台，把这一问问心。\n（等级达到 3300，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_3300") ? true : false; },
        r: function (me) {
            me.add_exp(800000000, 800000000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>三千三，问心已过。修为、潜能各 +800000000，悟道石 ×2。</hiy>");
            me.notify("<wht>墟海之西有一座铜山，山腰的炉火三日不熄——「昆吾山」，以 cr kunwu 可入。</wht>");
        }
    },
    { /* 4 */
        t: "开炉昆吾",
        d: "昆吾山是一座山，也是一座铸炉。山腹里嵌着一口极大的铜炉，炉心的火苗已经烧了几千年，把整座山都烧得通红。铸山主昆守着这口炉，铸了一辈子的兵器，却铸不出一样能把人留住的东西。你要进炉心，就得替他看一眼：剑成之日，那个该使剑的人来了没有。\n（通关副本「昆吾山」：cr kunwu）",
        c: this.FB("kunwu"),
        r: function (me) {
            me.add_exp(2400000000, 2400000000);
            me.add_obj("st/wudaoshi", 7);
            me.add_obj("st/xuanjing", 350);
            me.notify("<hiy>昆吾炉心已冷了一分。修为、潜能各 +2400000000，悟道石 ×7，玄晶 ×350。</hiy>");
        }
    },
    { /* 5 */
        t: "叩破三千五",
        d: "三千五百级。离开昆吾山时，铸山主把一柄还没开刃的剑胚递到你手里，说等你走到头了，自己回来开刃。回叩玄台问心，这一问问的是：你手里握着的东西，究竟是为谁握的。\n（等级达到 3500，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_3500") ? true : false; },
        r: function (me) {
            me.add_exp(1200000000, 1200000000);
            me.add_obj("st/wudaoshi", 3);
            me.notify("<hiy>三千五，问心已过。修为、潜能各 +1200000000，悟道石 ×3。</hiy>");
            me.notify("<wht>铜山以外，东方天际有树生光，满树金枝照得半片天都亮着——「扶桑」，以 cr fusang 可往。</wht>");
        }
    },
    { /* 6 */
        t: "晞发扶桑",
        d: "东海尽头生着一棵扶桑树，树高三千里，枝头各立一只金乌，轮流衔着日头往西送。扶桑主曦就坐在树下晒头发，日头在她发梢上滚过一回又滚过一回，她从不睁眼看。她说她等一个人问她一句：「天为什么每天都要亮一回？」\n（通关副本「扶桑」：cr fusang）",
        c: this.FB("fusang"),
        r: function (me) {
            me.add_exp(3000000000, 3000000000);
            me.add_obj("st/wudaoshi", 8);
            me.notify("<hiy>扶桑树下日光渐斜。修为、潜能各 +3000000000，悟道石 ×8。</hiy>");
        }
    },
    { /* 7 */
        t: "叩破三千七",
        d: "三千七百级。从扶桑下来，你两眼还晃着金白的日色。日头每天都要亮一回，不是因为它不知道累了，是因为这世上总有人还在等着天亮。回叩玄台，把这一问问心。\n（等级达到 3700，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_3700") ? true : false; },
        r: function (me) {
            me.add_exp(1400000000, 1400000000);
            me.add_obj("st/xuanjing", 450);
            me.notify("<hiy>三千七，问心已过。修为、潜能各 +1400000000，玄晶 ×450。</hiy>");
            me.notify("<wht>东方日色落尽处，虚无里立着九重高阙，阙上钟声隐隐——「钧天阙」，以 cr juntian 可入。</wht>");
        }
    },
    { /* 8 */
        t: "朝阙钧天",
        d: "钧天是传说里天帝听乐的地方，九重石阙，阙阙悬钟。如今阙上早已无神，唯有钟声还在按时自鸣——宫、商、角、徵、羽，一日五遍，从不差一刻。阙主无音守着一口最大的钟，她说这九重阙只是为人间那些没人听见的声音留个座，你来了，可听得见？\n（通关副本「钧天阙」：cr juntian）",
        c: this.FB("juntian"),
        r: function (me) {
            me.add_exp(4200000000, 4200000000);
            me.add_obj("st/wudaoshi", 9);
            me.notify("<hiy>钧天九阙钟止。修为、潜能各 +4200000000，悟道石 ×9。</hiy>");
        }
    },
    { /* 9 */
        t: "叩破三千九",
        d: "三千九百级。钟声还在耳畔余着，可你慢慢听出来了：那九重阙上钟，敲的其实都是同一口——叫的是走在路上的每一个人，生怕谁落了单。回叩玄台，把这一问问心。\n（等级达到 3900，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_3900") ? true : false; },
        r: function (me) {
            me.add_exp(2000000000, 2000000000);
            me.add_obj("st/wudaoshi", 4);
            me.notify("<hiy>三千九，问心已过。修为、潜能各 +2000000000，悟道石 ×4。</hiy>");
            me.notify("<wht>钧天阙下横着一条黑水，水弱得托不住影子——「弱水」，以 cr ruoshui 可入。</wht>");
        }
    },
    { /* 10 */
        t: "涤尘弱水",
        d: "弱水横贯东西，水极弱，连影子都托不住。渡口旧碑上刻着「过来的人，先洗一遍自己」。水心镜心坐着弱水君忘，她问你：「水里那个，你还认得吗？」你要走到镜前，看一看水里那个自己，再告诉他：认得，也能往下走。\n（通关副本「弱水」：cr ruoshui）",
        c: this.FB("ruoshui"),
        r: function (me) {
            me.add_exp(5600000000, 5600000000);
            me.add_obj("st/wudaoshi", 10);
            me.add_obj("st/xuanjing", 550);
            me.notify("<hiy>弱水洗尘已毕。修为、潜能各 +5600000000，悟道石 ×10，玄晶 ×550。</hiy>");
            me.notify("<wht>弱水尽头没有尽头，只有一道裂口，裂口之下有光——那是万水归处「归墟」，以 cr guixu 可入。</wht>");
        }
    },
    { /* 11 */
        t: "归真归墟",
        d: "万水归墟，万虚亦归墟。归墟心万灯列坐，每一盏灯下都是走到过这里的先行者。归墟主寂不问你从哪来、到哪去，只把手里那盏将熄的灯往你面前一递：走到这里的人，都得把名字留下，才算归真。你要走进那片灯海，走到她案前，告诉她自己叫什么。\n（通关副本「归墟」：cr guixu）",
        c: this.FB("guixu"),
        r: function (me) {
            me.add_exp(7600000000, 7600000000);
            me.add_obj("st/wudaoshi", 12);
            me.notify("<hiy>归墟万灯复明。修为、潜能各 +7600000000，悟道石 ×12。</hiy>");
            me.notify("<wht>归墟主寂方才那一句「名字留下」，只要那盏灯还亮着，就不算数——回叩玄台，以 tupo 叩破最后一道四千问心。</wht>");
        }
    },
    { /* 12 */
        t: "叩破四千",
        d: "四千级。你从归墟走出来，身后万家灯火齐明，照着你的背影。这一路你换过衣裳、换过名字、丢下过许多，唯独脚步没换。最后一道问心仍不在哪一个地方，在你肯不肯继续往下走。回叩玄台，以 tupo 答完这一问，御虚一卷便算走到了头。\n（等级达到 4000，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_4000") ? true : false; },
        r: function (me) {
            me.add_exp(3200000000, 3200000000);
            me.add_obj("st/xuanjing", 900);
            me.add_obj("st/wudaoshi", 12);
            me.add_title("御虚者", "main4");
            me.notify("<hio>御虚卷毕，御虚之名归你。修为、潜能各 +3200000000，玄晶 ×900，悟道石 ×12。</hio>");
            me.notify("<wht>四千级之上的路，已不在这一卷书里。传说五千级合道之时，才有资格去开那卷红·上卷的真典——往下走，路还长着。</wht>");
        }
    }
];

this.create("task/main4");

this.query_title = function (me) {
    var cur = me.query_temp("main4_step", 1);
    if (cur > this.STEPS.length) return "御虚卷·终";
    return "御虚卷（" + cur + "/" + this.STEPS.length + "）· " + this.STEPS[cur - 1].t;
};

this.query_desc = function (me) {
    var cur = me.query_temp("main4_step", 1);
    if (cur > this.STEPS.length) return "御虚一卷已终。万灯照着的归途之外，还有更高的卷册在等人去写。";
    return this.STEPS[cur - 1].d;
};

this.query_state = function (me) {
    if (me.query_temp("main3_step", 1) < 13) return 0;
    var cur = me.query_temp("main4_step", 1);
    if (cur > this.STEPS.length) return 3;
    if (this.STEPS[cur - 1].c.call(this, me)) return 2;
    return 1;
};

this.on_finish = function (me) {
    if (me.query_temp("main3_step", 1) < 13) return false;
    var cur = me.query_temp("main4_step", 1);
    if (cur > this.STEPS.length) return false;
    var st = this.STEPS[cur - 1];
    if (!st.c.call(this, me)) return false;
    me.set_temp("main4_step", cur + 1);
    st.r.call(this, me);
    return true;
};