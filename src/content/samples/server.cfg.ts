// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

/** The server owners' sample: a short server.cfg. Every command in it must exist on the server. */
export const serverCfgFile = 'server.cfg';

export const serverCfg = `
sv_hostname "My ROME VI server"
set license_key "romevi_sk_..."
endpoint_add_udp "0.0.0.0:46060"
sv_maxclients 32

# start your resources, a folder at a time
ensure [core]
ensure [gameplay]
`;
