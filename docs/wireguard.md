---
title: WireGuard VPN for Immich and remote web access
description: Connect EspFrame to a private Immich server and open the frame’s web settings remotely using its WireGuard IP address.
---

# WireGuard VPN for Immich and remote web access

A frame at a relative’s house can connect to your home WireGuard server and reach Immich at its usual private address. On supported native firmware, you can also [open the frame’s web settings remotely](#remote-web-access) through the same tunnel.

WireGuard is off by default. Nothing changes for frames that do not use it.

## What you need

- A WireGuard server you control, such as a router, with a free UDP port reachable from the internet.
- A separate WireGuard peer for each frame, with its own key pair and VPN address.
- An Immich server reachable from the VPN.

## Set up

1. Generate a key pair for the frame with any WireGuard tool, such as `wg genkey | tee frame.key | wg pubkey`.
2. On the server, add a peer using the frame's public key and allow only the frame's VPN address, for example `10.8.0.3/32`. Allow the VPN port through the server's firewall and let the VPN reach the Immich machine.
3. Open the web UI at `http://<device-ip>/` and open **Immich → Connection** to configure WireGuard.
4. Turn on **Connect through WireGuard**, open **Wireguard Vpn Settings**, and enter the connection details and the frame's **private key**.
5. Press **Restart now**. WireGuard settings apply when the frame starts.

| Field | What to enter |
|---|---|
| **Server Address** | Public IP address or hostname of the WireGuard server, with no `http://` and no port. |
| **Server Port** | The server's WireGuard UDP port, `51820` by default. |
| **Frame Address** | The VPN address assigned to this frame on the server, for example `10.8.0.3`. |
| **Network Mask** | The subnet mask for **Frame Address**, for example `255.255.255.0`. |
| **Allowed IPs** | Up to four addresses or networks to reach through the VPN, separated by commas. For example, `192.168.88.10/32, 10.8.0.2/32` covers the Immich server and one laptop. |
| **Server Public Key** | The public key of the WireGuard interface on the server. |
| **Frame Private Key** | The private key matching the public key you gave the server. |

Keep the **Immich Server URL** set to Immich's normal address, such as `http://192.168.88.10:2283`.

## How traffic is routed

**Frame Address** and **Network Mask** define the frame’s VPN subnet. **Allowed IPs** can include other networks, so Immich can stay on your home network. Directly connected Wi-Fi networks take priority when addresses overlap.

## Remote web access

Remote access requires [native firmware with WireGuard web access](https://github.com/jtenniswood/espframe/pull/591). Earlier builds can show **Connected** and load photos while still returning a 404 at the frame’s VPN address.

1. On the frame, open **Immich → Connection**. In **Allowed IPs**, keep the Immich entry and add the laptop’s VPN address, for example `10.8.0.2/32`. Choose **Restart now** if you changed the settings.
2. On the VPN server, allow the laptop to reach the frame at `10.8.0.3` on **TCP port 80**. Keep the frame’s peer entry on the server set to `10.8.0.3/32`.
3. On the laptop, connect to the VPN. Check that the VPN routes traffic for `10.8.0.3` through the tunnel.
4. Once the frame shows **Connected**, open `http://10.8.0.3/` in your browser. Replace `10.8.0.3` with the **Frame Address** you assigned. If you manage several frames, bookmark each address.

The web admin password is optional. If you set one, sign in as `espframe` with that password.

Without a password, anyone who can reach the page through the allowed VPN routes can change settings. Restrict access to trusted devices on the VPN server. Keep TCP port 80 closed to the public internet.

::: warning Before turning off WireGuard
If you turn off **Connect through WireGuard** while using the tunnel, the browser asks you to confirm. Choose **Cancel** to stay connected. Confirming ends your remote session immediately, so make sure you can reach the frame on its local Wi-Fi network first.
:::

## Private key and backups

The private key is stored on the frame and is never shown again after saving. The web UI only shows whether a key is set, and you can replace or remove it. WireGuard settings, including the key, are **not** included in [backups](/backup), so enter them again on a restored or replacement frame.

## Limits

- IPv4 only, with one server peer.
- The frame needs the correct time before the tunnel can start, so it waits for the clock to sync.
- If the tunnel cannot be set up, for example because a field is missing or invalid, the frame logs the reason and carries on without it. It still starts normally and never reboots because the VPN is down.
- On legacy firmware, restart after switching WireGuard off.

## Checking the tunnel

When WireGuard is running, the card shows whether the tunnel is **Connected** and how long ago the last handshake was. It is read-only and appears once the frame reports it. A saved setting that has not been applied yet shows "restart to apply".

While the tunnel is enabled, the frame also writes a status line to the **Logs** tab about every 30 seconds, and when an Immich request starts or fails. The line shows:

- whether the Immich server is a hostname or an IPv4 address, and the address it resolved to;
- which network interface the frame uses to reach that address (`wg` is the tunnel, `st` is Wi-Fi);
- whether that address is inside the tunnel's netmask and allowed IPs.

If the address is outside both, traffic does not use the tunnel. This commonly happens when the Immich hostname resolves to a public address on another network instead of your home network address.

If the frame joins a network that uses the same addresses as the Immich network, it keeps the tunnel interface behind Wi-Fi so local traffic stays local.

## Troubleshooting

- Check the frame's logs on the **Logs** tab for lines starting with `wireguard`.
- If the log says a field is "missing or invalid", fix that field and restart.
- If the tunnel starts but photos do not load, check that **Allowed IPs** includes the Immich address and the VPN server allows the frame to reach it.
- If the web page times out, check that your device routes the frame’s VPN address through the VPN and that the server allows TCP port 80 between them.
- If you see **Settings are unavailable on this connection**, open the numeric **Frame Address** over HTTP. Check that **Allowed IPs** includes your device’s source address as seen by the frame. If the frame would reply over local Wi-Fi because the networks overlap, use a different VPN subnet.
- See [Troubleshooting](/troubleshooting) for general connection problems.
