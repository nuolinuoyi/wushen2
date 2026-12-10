// 方向直发：MUD 里玩家习惯直接敲 n / north / 东，不用带 go。
// 原版 WORLD.DEFAULT_COMMAND 是空的，单敲方向只会回一个"什么？"。
// 这里把方向词注册成指令，转手交给 go 处理。
(function () {
    var DIR_LIST = {
        n: 'north', s: 'south', e: 'east', w: 'west',
        ne: 'northeast', nw: 'northwest', se: 'southeast', sw: 'southwest',
        u: 'up', d: 'down',
        north: 'north', south: 'south', east: 'east', west: 'west',
        up: 'up', down: 'down', enter: 'enter', out: 'out',
        northeast: 'northeast', northwest: 'northwest',
        southeast: 'southeast', southwest: 'southeast',
        northup: 'northup', southup: 'southup', eastup: 'eastup', westup: 'westup',
        northdown: 'northdown', southdown: 'southdown', eastdown: 'eastdown', westdown: 'westdown',
        '北': 'north', '南': 'south', '东': 'east', '西': 'west',
        '上': 'up', '下': 'down', '东北': 'northeast', '西北': 'northwest',
        '东南': 'southeast', '西南': 'southwest'
    };
    DIR_LIST.southeast = 'southeast';

    Object.keys(DIR_LIST).forEach(function (key) {
        if (WORLD.COMMANDS[key]) return; // 已有同名指令就不抢
        WORLD.COMMANDS[key] = {
            allow_level: 0,
            allow_die: false,
            allow_faint: false,
            allow_state: false,
            allow_fight: true,
            enter: function (me) {
                var go = WORLD.COMMANDS['go'];
                if (go) return go.enter(me, DIR_LIST[key]);
            }
        };
    });
})();
