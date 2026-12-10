fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'noname-loadscreen'
author 'NoName Scripts'
description 'Custom loading screen (video background + music player)'
version '1.1.0'

-- Page shown while loading
loadscreen 'html/index.html'

-- The loading screen stays until a script closes it (see Config.AutoShutdown in config.lua)
loadscreen_manual_shutdown 'yes'

-- Cursor enabled so the music player can be clicked
loadscreen_cursor 'yes'

shared_script 'config.lua'
client_script 'client/main.lua'
server_script 'server/main.lua'

files {
    'html/index.html',
    'html/style.css',
    'html/config.js',
    'html/app.js',
    'html/media/*',
    'html/music/*',
}

-- Open source version: nothing is encrypted, every file stays editable
escrow_ignore {
    '*.lua',
    'client/*.lua',
    'server/*.lua',
}
