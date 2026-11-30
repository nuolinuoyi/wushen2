// 原版存档：每 720 次心跳（5 秒一次 = 1 小时）才落一次盘，断线后还要挂满 1 小时才真正下线保存。
// 实际效果是服务器一重启，玩家这一小时练的东西全没了。这里补一层：
//   1. 每 60 秒把所有在线角色写盘一次；
//   2. 玩家断线（socket 关闭）立刻保存该角色。
(function () {
    if (global.__AUTOSAVE_ON) return;
    global.__AUTOSAVE_ON = true;

    setInterval(function () {
        try {
            if (WORLD.USERS && WORLD.USERS.length > 0) WORLD.save();
        } catch (e) {
            console.log("autosave error", e && e.message);
        }
    }, 60000);

    var old_disconnect = WORLD.disconnect;
    WORLD.disconnect = function (socket) {
        try {
            var u = socket && socket.user;
            if (u && u.id && u.getData) u.save();
        } catch (e) { }
        return old_disconnect.call(this, socket);
    };
})();
