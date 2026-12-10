-- Envoie quelques infos au loading screen (accessibles en JS via window.nuiHandoverData)
AddEventHandler('playerConnecting', function(name, _, deferrals)
    deferrals.handover({
        playerName = name,
        players = #GetPlayers(),
        maxPlayers = GetConvarInt('sv_maxclients', 48),
    })
end)
