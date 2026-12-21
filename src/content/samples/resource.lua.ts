// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

/** The developers' sample: a resource's server script. Every class, hook and method in it must exist in the script API. */
export const resourceFile = 'resources/[local]/welcome/server.pluto';

export const resourceLua = `

Player.OnJoining(function(player)
    player:Spawn(Vector3(-990.0, -2700.0, 20.0), 90.0)
end)

Command.Register('heal', function(player)
    if not player then return end
    player:SetHealth(200)
end)
`;
