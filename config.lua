Config = {}

-- Visuals (video, music, texts, colors, language) are set in html/config.js.
-- This file only handles when the loading screen closes.

-- 'auto' : if a multicharacter script is running (noname-multichar, esx_multicharacter,
--          qb-multicharacter...), it closes the loading screen itself. Otherwise this resource
--          closes it as soon as the session is ready.
-- true   : this resource always closes it when the session is ready.
-- false  : another script closes it (exports['noname-loadscreen']:Shutdown()).
Config.AutoShutdown = 'auto'

-- Multicharacter scripts checked by 'auto'
Config.MulticharResources = { 'noname-multichar', 'esx_multicharacter', 'qb-multicharacter', 'qbx_multicharacter', 'um-multicharacter', '0r-multicharacterv2' }

-- Delay (ms) before closing when this resource closes it itself.
Config.AutoShutdownDelay = 1500

-- Safety net: if nobody closed the loading screen X ms after the session started,
-- close it anyway. 0 = disabled.
Config.SafetyTimeout = 60000