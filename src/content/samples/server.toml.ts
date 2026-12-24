// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

/** The server owners' sample: a short server.toml. Every table and key in it must exist on the server. */
export const serverTomlFile = 'server.toml';

export const serverToml = `
# The license key is in secrets.toml.
[server]
name = "My ROME VI server"
max_players = 32

[network]
listen = "0.0.0.0:46060"

[resources]
# your resources, a folder at a time
start = ["[core]", "[gameplay]"]
`;
