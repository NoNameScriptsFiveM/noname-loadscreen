local closed = false

local function shutdown()
    if closed then return end
    closed = true
    -- Short fade on the page before closing the NUI
    SendLoadingScreenMessage(json.encode({ eventName = 'noname:fadeOut' }))
    Wait(600)
    ShutdownLoadingScreen()
    ShutdownLoadingScreenNui()
end

exports('Shutdown', shutdown)

CreateThread(function()
    while not NetworkIsSessionStarted() do Wait(250) end

    local auto = Config.AutoShutdown == true
    if Config.AutoShutdown == 'auto' then
        auto = true
        for _, res in ipairs(Config.MulticharResources or {}) do
            if GetResourceState(res) == 'started' then auto = false break end
        end
    end

    if auto then
        Wait(Config.AutoShutdownDelay)
        shutdown()
        return
    end

    if Config.SafetyTimeout and Config.SafetyTimeout > 0 then
        Wait(Config.SafetyTimeout)
        if not closed and GetIsLoadingScreenActive() then
            shutdown()
        end
    end
end)
