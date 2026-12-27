---
title: Connect EspFrame to Immich Over a WireGuard VPN
description: Set up a WireGuard tunnel from the frame's web UI so a digital photo frame can reach a private Immich server from another network.
---

# Connect EspFrame to Immich Over a WireGuard VPN

Use WireGuard when the frame is not on the same network as your Immich server, for example a frame at a relative's house. The frame connects to your WireGuard server (usually your home router), and Immich stays reachable at its normal home network address.

WireGuard is off by default. Nothing changes for frames that do not use it.

## What you need

- A WireGuard server you control, such as a router, with a free UDP port reachable from the internet.
- A new WireGuard peer on that server for the frame, using the frame's **public key** (see below).
- Immich reachable from the VPN, at an address inside the network you allow for the peer.

## Set up

1. Generate a key pair for the frame with any WireGuard tool, such as `wg genkey | tee frame.key | wg pubkey`.
2. On the server, add a peer using the frame's public key and allow only the frame's VPN address, for example `10.8.0.2/32`. Allow the VPN port through the server's firewall and let the VPN reach the Immich machine.
3. Open the web UI at `http://<device-ip>/` and open **Immich → Connection** to configure WireGuard.
4. Turn on **Connect through WireGuard**, open **Wireguard Vpn Settings**, and enter the connection details and the frame's **private key**.
5. Press **Restart now**. WireGuard settings apply when the frame starts.

| Field | What to enter |
|---|---|
| **Server Address** | Public IP address or hostname of the WireGuard server, with no `http://` and no port. |
| **Server Port** | The server's WireGuard UDP port, `51820` by default. |
| **Frame Address** | The frame's VPN address, matching the peer on the server, for example `10.8.0.2`. |
| **Network Mask** | The subnet mask for the frame's VPN address, for example `255.255.255.0`. |
| **Allowed IPs** | Up to four hosts or networks to reach through the VPN, separated by commas, for example `192.168.88.0/24`. |
| **DNS Servers** | One or two IPv4 addresses separated by a comma. Leave blank to keep using Wi-Fi DNS. This field appears on firmware that supports VPN DNS. |
| **Server Public Key** | The public key of the WireGuard interface on the server. |
| **Frame Private Key** | The private key matching the public key you gave the server. |

Keep the **Immich Server URL** set to Immich's normal address, such as `http://192.168.88.10:2283`.

## How traffic is routed

The VPN can reach networks outside the frame's VPN subnet. Include the addresses of Immich and any VPN DNS servers in **Allowed IPs**. A directly connected Wi-Fi network takes priority if its addresses overlap.

## Use a private Immich hostname

If your Immich URL works at home but stops working away from home, the new Wi-Fi network may not know your private hostname. **Allowed IPs** controls routing. Use **DNS Servers** to tell the frame where to look up the name.

For example, suppose Pi-hole at `192.168.88.2` resolves `immich.example.com` to Nginx Proxy Manager at `192.168.88.10`.

1. Keep **Immich Server URL** set to `https://immich.example.com` so the proxy receives the expected hostname and the HTTPS certificate matches.
2. Enter `192.168.88.2` in **DNS Servers** and `192.168.88.2/32, 192.168.88.10/32` in **Allowed IPs**. If you already allow `192.168.88.0/24`, it covers both.
3. Make sure the VPN allows DNS queries to Pi-hole and HTTPS connections to the proxy. Press **Restart now**.

Before connecting, the frame needs to sync its clock over Wi-Fi and resolve the WireGuard server's hostname using Wi-Fi DNS. Once connected, it uses the configured DNS servers for the whole frame. It skips DNS servers that would route outside the VPN, including addresses on the local Wi-Fi network. When the tunnel disconnects, the frame restores Wi-Fi DNS.

## Private key and backups

The private key is stored on the frame and is never shown again after saving. The web UI only shows whether a key is set, and you can replace or remove it. WireGuard settings, including the key, are **not** included in [backups](/backup), so enter them again on a restored or replacement frame.

## Limits

- IPv4 only, with one server peer.
- If the tunnel cannot be set up, for example because a field is missing or invalid, the frame logs the reason and carries on without it. It still starts normally and never reboots because the VPN is down.
- In Native Preview, turning WireGuard off disconnects the tunnel immediately. On legacy firmware, restart after switching it off.

## Checking the tunnel

When WireGuard is running, the card shows whether the tunnel is **Connected** and how long ago the last handshake was. It is read-only and appears once the frame reports it. A saved setting that has not been applied yet shows "restart to apply".

While the tunnel is enabled, the frame also writes a status line to the **Logs** tab about every 30 seconds, and when an Immich request starts or fails. The line shows:

- whether the Immich server is a hostname or an IPv4 address, and the address it resolved to;
- which network interface the frame uses to reach that address (`wg` is the tunnel, `st` is Wi-Fi);
- whether that address is inside the tunnel's netmask and allowed IPs.

If the address is outside both, traffic does not use the tunnel. This commonly happens when the Immich hostname resolves to a public address on another network instead of your home network address.

## Troubleshooting

- Check the frame's logs on the **Logs** tab for lines starting with `wireguard`.
- If the log says a field is "missing or invalid", fix that field and restart.
- If the tunnel connects but Immich does not load, check that the hostname resolves to the expected private IP and the logs show `wg` for that address. Confirm that the VPN allows the frame to reach it.
- See [Troubleshooting](/troubleshooting) for general connection problems.
