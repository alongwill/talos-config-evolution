/*
 * Data for the Talos Config Explorer v2 (v1alpha1 <-> multi-doc evolution).
 *
 * GENERATED FILE -- do not hand-edit. Regenerate with ./generate-data.py
 * (see that script's docstring for how each field is derived).
 *
 * window.TALOS_DOCS      [{kind, group, since, desc, ubuntu, lesson?}]
 * window.TALOS_V1ALPHA1  {machine:[node], cluster:[node]}
 *   node = {path, field, type, deprecated, note, replacedBy[], desc, children?}
 */
window.TALOS_DOCS = [
 {
  "kind": "BGPInstanceConfig",
  "group": "network",
  "since": "v1.14",
  "desc": "Native BGP via an embedded GoBGP instance \u2014 named instances that can advertise VIP/pod CIDRs and import routes between instances, no external speaker needed.",
  "ubuntu": "FRR / BIRD / GoBGP running as a daemon."
 },
 {
  "kind": "BlackholeRouteConfig",
  "group": "network",
  "since": "v1.13",
  "desc": "Install a blackhole route to silently drop traffic to a prefix.",
  "ubuntu": "`ip route add blackhole 10.0.0.0/8`."
 },
 {
  "kind": "BondConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Bond several links into one for link aggregation / failover, choosing a bonding mode.",
  "ubuntu": "`/etc/network/interfaces` bond-*, or netplan `bonds:` (kernel `bonding` module)."
 },
 {
  "kind": "BridgeConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Create a software L2 bridge and enslave links to it.",
  "ubuntu": "`brctl`/`ip link add type bridge`, netplan `bridges:`."
 },
 {
  "kind": "CRIBaseRuntimeSpecConfig",
  "group": "cri",
  "since": "v1.14",
  "desc": "Set the containerd base OCI runtime spec applied to all containers.",
  "ubuntu": "containerd `config.toml` default runtime spec / `/etc/containerd/`."
 },
 {
  "kind": "CRICustomizationConfig",
  "group": "cri",
  "since": "v1.14",
  "desc": "Layer additional containerd/CRI config customizations (dedicated doc, replaces inline file tweaks).",
  "ubuntu": "Drop-in files under `/etc/containerd/config.toml` includes."
 },
 {
  "kind": "DHCPv4Config",
  "group": "network",
  "since": "v1.12",
  "desc": "Tune the DHCPv4 client per link. v1.14 adds `ignoreRoutes`; `skipHostnameRequest` avoids DHCP hostname override.",
  "ubuntu": "`dhclient`/networkd DHCP options, netplan `dhcp4: true` + `dhcp4-overrides:`."
 },
 {
  "kind": "DHCPv6Config",
  "group": "network",
  "since": "v1.12",
  "desc": "Tune the DHCPv6 client per link.",
  "ubuntu": "networkd `DHCP=ipv6`, netplan `dhcp6:` overrides."
 },
 {
  "kind": "DiscoveryIdentityConfig",
  "group": "cluster",
  "since": "v1.14",
  "desc": "Holds the cluster ID and shared secret (extracted from v1alpha1) that identify the cluster to discovery.",
  "ubuntu": "No equivalent \u2014 cluster join secret material."
 },
 {
  "kind": "DiscoveryServiceConfig",
  "group": "cluster",
  "since": "v1.14",
  "desc": "Configure the external discovery service registry endpoint used for node discovery.",
  "ubuntu": "No equivalent \u2014 a hosted membership/discovery service."
 },
 {
  "kind": "DummyLinkConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Create a dummy interface (a stable local address holder / blackhole).",
  "ubuntu": "`ip link add dummy0 type dummy`."
 },
 {
  "kind": "EnvironmentConfig",
  "group": "runtime",
  "since": "v1.13",
  "desc": "Set machine-wide environment variables (replaces `.machine.env`).",
  "ubuntu": "`/etc/environment`."
 },
 {
  "kind": "EtcFileConfig",
  "group": "runtime",
  "since": "v1.14",
  "desc": "Declaratively manage files under /etc (name/contents/mode).",
  "ubuntu": "Directly editing files in `/etc` (here it's declarative & immutable elsewhere)."
 },
 {
  "kind": "EthernetConfig",
  "group": "network",
  "since": "v1.10",
  "desc": "Tune NIC hardware settings: ring buffers, channels, features (offloads), and WoL.",
  "ubuntu": "`ethtool` and its persistent config."
 },
 {
  "kind": "EventSinkConfig",
  "group": "runtime",
  "since": "v1.5",
  "desc": "Send Talos runtime events to an external gRPC sink.",
  "ubuntu": "journald + an event exporter, or auditd forwarding."
 },
 {
  "kind": "ExistingVolumeConfig",
  "group": "block",
  "since": "v1.11",
  "desc": "Adopt an already-formatted volume (by selector) without wiping it, and mount it.",
  "ubuntu": "Adding an existing filesystem to `/etc/fstab` by UUID.",
  "lesson": {
   "label": "Lesson 4: Raw, existing & removal",
   "href": "../storage/lessons/04-raw-existing-removal.md"
  }
 },
 {
  "kind": "ExtensionServiceConfig",
  "group": "extensions",
  "since": "v1.7",
  "desc": "Provide runtime config (env, files, args) to an installed extension service.",
  "ubuntu": "A systemd unit drop-in + `EnvironmentFile` for an add-on daemon."
 },
 {
  "kind": "ExternalVolumeConfig",
  "group": "block",
  "since": "v1.13",
  "desc": "Reference storage provisioned/attached outside Talos (e.g. iSCSI/cloud disk) so it can be mounted.",
  "ubuntu": "Mounting an attached SAN/cloud disk via fstab/systemd.mount."
 },
 {
  "kind": "FilesystemScrubConfig",
  "group": "block",
  "since": "v1.14",
  "desc": "Schedule periodic online filesystem scrubbing (xfs_scrub / btrfs scrub) on filesystems that support it (min interval 10s).",
  "ubuntu": "A cron/systemd-timer running `xfs_scrub` or `btrfs scrub start`."
 },
 {
  "kind": "FilesystemTrimConfig",
  "group": "block",
  "since": "v1.14",
  "desc": "Schedule periodic `fstrim` on SSD-backed volumes (default 7-day interval), with a per-volume `trim:` override.",
  "ubuntu": "The `fstrim.timer` systemd timer.",
  "lesson": {
   "label": "Lesson 7: LVM & trim",
   "href": "../storage/lessons/07-lvm-and-trim.md"
  }
 },
 {
  "kind": "HCloudVIPConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Manage a Hetzner Cloud floating IP as a VIP via the cloud API.",
  "ubuntu": "keepalived + a cloud floating-IP hook script."
 },
 {
  "kind": "HTTPProbeConfig",
  "group": "network",
  "since": "v1.14",
  "desc": "Define an HTTP reachability probe used by network readiness logic.",
  "ubuntu": "`curl --fail` health check."
 },
 {
  "kind": "HostnameConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Set the node hostname (and domain).",
  "ubuntu": "`hostnamectl set-hostname`, `/etc/hostname`."
 },
 {
  "kind": "ImageCacheConfig",
  "group": "cri",
  "since": "v1.14",
  "desc": "Enable the local image cache (`local.enabled: true`) \u2014 the canonical replacement for `.machine.features.imageCache.localEnabled`.",
  "ubuntu": "A pull-through registry mirror (e.g. `registry:2` proxy) you'd run yourself."
 },
 {
  "kind": "ImageVerificationConfig",
  "group": "security",
  "since": "v1.13",
  "desc": "Machine-wide container image signature verification policy.",
  "ubuntu": "cosign policy-controller / containerd image verification."
 },
 {
  "kind": "KernelModuleConfig",
  "group": "runtime",
  "since": "v1.14",
  "desc": "Load kernel modules with options (multi-doc, replaces `.machine.kernel.modules`).",
  "ubuntu": "`/etc/modules-load.d/` + `/etc/modprobe.d/`."
 },
 {
  "kind": "KmsgLogConfig",
  "group": "runtime",
  "since": "v1.5",
  "desc": "Ship kernel/service logs to a remote sink (UDP/TCP json_lines).",
  "ubuntu": "rsyslog/journald remote forwarding."
 },
 {
  "kind": "KubeAPIServerCAConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "The Kubernetes API server CA cert/key (extracted from the secrets bundle).",
  "ubuntu": "`/etc/kubernetes/pki/ca.{crt,key}`."
 },
 {
  "kind": "KubeAPIServerConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "kube-apiserver settings: extra args, extra volumes, cert SANs, admission.",
  "ubuntu": "kubeadm `apiServer:` / static-pod manifest flags."
 },
 {
  "kind": "KubeAdmissionControlConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Admission controller / PodSecurity configuration for the API server.",
  "ubuntu": "apiserver `--admission-control-config-file`."
 },
 {
  "kind": "KubeAggregatorCAConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "The front-proxy/aggregator CA used for the API aggregation layer.",
  "ubuntu": "`/etc/kubernetes/pki/front-proxy-ca.*`."
 },
 {
  "kind": "KubeAuditPolicyConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "API server audit policy.",
  "ubuntu": "apiserver `--audit-policy-file`."
 },
 {
  "kind": "KubeAuthenticationConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "API server authentication config (e.g. structured auth / OIDC).",
  "ubuntu": "apiserver `--authentication-config` / OIDC flags."
 },
 {
  "kind": "KubeAuthorizerConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "API server authorization mode/config (e.g. structured authz).",
  "ubuntu": "apiserver `--authorization-config`."
 },
 {
  "kind": "KubeClusterConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Cluster-wide Kubernetes base settings (name, dns domain, cluster-level toggles) extracted from v1alpha1 `.cluster`.",
  "ubuntu": "kubeadm `ClusterConfiguration`."
 },
 {
  "kind": "KubeControllerManagerConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "kube-controller-manager extra args and volumes.",
  "ubuntu": "kubeadm `controllerManager:` flags."
 },
 {
  "kind": "KubeCoreDNSConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Cluster DNS (CoreDNS) settings, or disabling the managed deployment.",
  "ubuntu": "CoreDNS `Corefile` ConfigMap."
 },
 {
  "kind": "KubeCredentialProviderConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Kubelet image credential provider config for registry auth.",
  "ubuntu": "kubelet `--image-credential-provider-config`."
 },
 {
  "kind": "KubeEtcdEncryptionConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Encryption-at-rest config for Kubernetes secrets in etcd.",
  "ubuntu": "apiserver `--encryption-provider-config`."
 },
 {
  "kind": "KubeExternalManifestConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Bootstrap manifests fetched from external URLs at cluster bootstrap.",
  "ubuntu": "`kubectl apply -f https://...`."
 },
 {
  "kind": "KubeFlannelCNIConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Flannel CNI settings; `backendMTU` now auto-aligns to the KubeSpan MTU.",
  "ubuntu": "A Flannel `ConfigMap`/DaemonSet you'd apply by hand."
 },
 {
  "kind": "KubeInlineManifestConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Bootstrap manifests embedded inline, applied once at cluster bootstrap.",
  "ubuntu": "`kubectl apply -f` run once post-install."
 },
 {
  "kind": "KubeNetworkConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Pod/service CIDRs and cluster networking (moved out of `.cluster.network`); supports per-node pod CIDR.",
  "ubuntu": "kubeadm `networking:` (podSubnet/serviceSubnet)."
 },
 {
  "kind": "KubeNodeConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Per-node Kubernetes settings extracted from the v1alpha1 `.cluster`/`.machine` blocks.",
  "ubuntu": "kubeadm `JoinConfiguration`/node registration options."
 },
 {
  "kind": "KubePrismConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "KubePrism \u2014 the local load-balancing API endpoint on each node (replaces `.machine.features.kubePrism`).",
  "ubuntu": "A local haproxy/nginx fronting the API servers."
 },
 {
  "kind": "KubeProxyConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "kube-proxy settings (mode, extra args), or disabling it for eBPF CNIs.",
  "ubuntu": "kube-proxy `ConfigMap`/DaemonSet args."
 },
 {
  "kind": "KubeSchedulerConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "kube-scheduler extra args, config, and volumes.",
  "ubuntu": "kubeadm `scheduler:` flags / scheduler config file."
 },
 {
  "kind": "KubeServiceAccountConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Service-account issuer/signing key configuration.",
  "ubuntu": "apiserver `--service-account-*` keys/issuer."
 },
 {
  "kind": "KubeSpanConfig",
  "group": "network",
  "since": "v1.13",
  "desc": "Enable/configure KubeSpan \u2014 Talos's automatic WireGuard mesh between all cluster nodes.",
  "ubuntu": "No direct equivalent; conceptually a managed WireGuard mesh (like Tailscale/Nebula) built into the OS."
 },
 {
  "kind": "KubeSpanEndpointsConfig",
  "group": "network",
  "since": "v1.8",
  "desc": "Provide extra/override endpoints for KubeSpan peers (e.g. behind NAT).",
  "ubuntu": "WireGuard peer `Endpoint =` lines."
 },
 {
  "kind": "KubeStaticPodConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Define extra static pods to run on nodes (moved out of `.machine.pods`).",
  "ubuntu": "Files in `/etc/kubernetes/manifests/`."
 },
 {
  "kind": "KubeTalosAPIAccessConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Controls whether/which Talos API access is granted to workloads in Kubernetes (moved out of Kubernetes config).",
  "ubuntu": "No equivalent \u2014 Talos-specific RBAC bridge."
 },
 {
  "kind": "KubeletConfig",
  "group": "kubernetes",
  "since": "v1.14",
  "desc": "Kubelet configuration (replaces `.machine.kubelet`): extra args, node IP, feature gates, extra mounts.",
  "ubuntu": "`/var/lib/kubelet/config.yaml` + kubelet flags."
 },
 {
  "kind": "LVMLogicalVolumeConfig",
  "group": "storage",
  "since": "v1.14",
  "desc": "Declaratively define logical volumes in a VG (linear/raid0/raid1/raid10). Reconcile is additive-only \u2014 shrinking errors out.",
  "ubuntu": "`lvcreate`.",
  "lesson": {
   "label": "Lesson 7: LVM & trim",
   "href": "../storage/lessons/07-lvm-and-trim.md"
  }
 },
 {
  "kind": "LVMVolumeGroupConfig",
  "group": "storage",
  "since": "v1.14",
  "desc": "Declaratively define an LVM volume group from matching physical volumes/disks.",
  "ubuntu": "`pvcreate` + `vgcreate`.",
  "lesson": {
   "label": "Lesson 7: LVM & trim",
   "href": "../storage/lessons/07-lvm-and-trim.md"
  }
 },
 {
  "kind": "Layer2VIPConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Configure a shared/floating layer-2 VIP for HA control planes (gratuitous-ARP failover).",
  "ubuntu": "keepalived / VRRP."
 },
 {
  "kind": "LinkAliasConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Give a link a stable alias/selector so config can target it by predictable name rather than kernel name (eth0/enp3s0).",
  "ubuntu": "systemd `.link` files with `[Match]`, or udev NAME= rules."
 },
 {
  "kind": "LinkConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Configure a physical/logical network link: up/down, MTU, and whether it participates in DHCP.",
  "ubuntu": "`ip link set`, netplan `ethernets:` stanza, or `/etc/network/interfaces`."
 },
 {
  "kind": "NetworkDefaultActionConfig",
  "group": "network",
  "since": "v1.6",
  "desc": "Set the default ingress firewall policy (accept vs block) that the rules refine.",
  "ubuntu": "`ufw default deny incoming`, nftables base-chain policy."
 },
 {
  "kind": "NetworkRuleConfig",
  "group": "network",
  "since": "v1.6",
  "desc": "Declare an ingress firewall rule (ports/protocols/sources) for the host.",
  "ubuntu": "`ufw allow`, an nftables/iptables rule."
 },
 {
  "kind": "OOMConfig",
  "group": "runtime",
  "since": "v1.12",
  "desc": "Configure the userspace OOM handler: CEL trigger/ranking expressions for which cgroup to kill under memory pressure.",
  "ubuntu": "systemd-oomd + `oomd.conf` / cgroup memory settings."
 },
 {
  "kind": "PCIDriverRebindConfig",
  "group": "hardware",
  "since": "v1.10",
  "desc": "Rebind a PCI device to a different kernel driver (e.g. hand a NIC/GPU to vfio-pci for passthrough).",
  "ubuntu": "`driverctl`, or manual `echo` into `/sys/bus/pci/drivers/*/{bind,unbind}`."
 },
 {
  "kind": "RAIDArrayConfig",
  "group": "storage",
  "since": "v1.14",
  "desc": "Declaratively provision a Linux MD (software RAID) array from matching disks; Talos can boot from a RAID1 array.",
  "ubuntu": "`mdadm --create` + `/etc/mdadm/mdadm.conf`."
 },
 {
  "kind": "RawVolumeConfig",
  "group": "block",
  "since": "v1.11",
  "desc": "Provision a raw (unformatted) partition to hand to a CSI driver or app that manages its own format.",
  "ubuntu": "A bare partition with no filesystem (e.g. for LVM PV or a DB raw device).",
  "lesson": {
   "label": "Lesson 4: Raw, existing & removal",
   "href": "../storage/lessons/04-raw-existing-removal.md"
  }
 },
 {
  "kind": "RegistryAuthConfig",
  "group": "cri",
  "since": "v1.12",
  "desc": "Provide pull credentials for a registry.",
  "ubuntu": "`~/.docker/config.json` / containerd registry auth."
 },
 {
  "kind": "RegistryMirrorConfig",
  "group": "cri",
  "since": "v1.12",
  "desc": "Point a registry (e.g. docker.io) at one or more mirror endpoints; replaces `.machine.registries.mirrors`.",
  "ubuntu": "containerd `hosts.toml` / `/etc/containerd/certs.d`."
 },
 {
  "kind": "RegistryTLSConfig",
  "group": "cri",
  "since": "v1.12",
  "desc": "Provide TLS settings (CA/insecure/client cert) for a registry.",
  "ubuntu": "containerd `hosts.toml` `ca`/`skip_verify`."
 },
 {
  "kind": "ResolverConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Set DNS nameservers and search domains. v1.14 adds per-server protocol (Do53/DoT/DoH) + host DNS caching options; `domains` override DHCP search domains.",
  "ubuntu": "`/etc/resolv.conf`, systemd-resolved (`resolvectl`), netplan `nameservers:`."
 },
 {
  "kind": "RoutingRuleConfig",
  "group": "network",
  "since": "v1.13",
  "desc": "Add policy routing rules (rule table selection by src/fwmark).",
  "ubuntu": "`ip rule add`."
 },
 {
  "kind": "SecurityProfileConfig",
  "group": "runtime",
  "since": "v1.14",
  "desc": "Adjust machine security profile settings (e.g. seccomp/hardening toggles).",
  "ubuntu": "AppArmor/SELinux profiles + sysctl hardening."
 },
 {
  "kind": "SideroLinkConfig",
  "group": "siderolink",
  "since": "v1.5",
  "desc": "Configure the SideroLink point-to-point WireGuard management overlay (used by Omni).",
  "ubuntu": "A management VPN back to a control plane (WireGuard tunnel)."
 },
 {
  "kind": "StaticHostConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Add static host-to-IP mappings resolved locally.",
  "ubuntu": "`/etc/hosts` entries."
 },
 {
  "kind": "SwapVolumeConfig",
  "group": "block",
  "since": "v1.11",
  "desc": "Provision a swap volume (optionally encrypted); pairs with Kubernetes swap support.",
  "ubuntu": "`mkswap` + `swapon` + fstab swap line.",
  "lesson": {
   "label": "Lesson 5: Swap & zswap",
   "href": "../storage/lessons/05-swap-and-zswap.md"
  }
 },
 {
  "kind": "SysctlConfig",
  "group": "runtime",
  "since": "v1.14",
  "desc": "Set kernel sysctls (replaces `.machine.sysctls`); config generate emits it as a multi-doc.",
  "ubuntu": "`/etc/sysctl.d/*.conf` / `sysctl -w`."
 },
 {
  "kind": "SysfsConfig",
  "group": "runtime",
  "since": "v1.14",
  "desc": "Set /sys attributes (replaces `.machine.sysfs`).",
  "ubuntu": "`echo ... > /sys/...` via a tmpfiles/udev rule."
 },
 {
  "kind": "TCPProbeConfig",
  "group": "network",
  "since": "v1.13",
  "desc": "Define a TCP reachability probe used by network readiness logic.",
  "ubuntu": "`nc -z` / a systemd health check."
 },
 {
  "kind": "TimeSyncConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Configure NTP time servers.",
  "ubuntu": "`timesyncd.conf`/chrony `server` lines."
 },
 {
  "kind": "TrustedRootsConfig",
  "group": "security",
  "since": "v1.8",
  "desc": "Add extra trusted CA root certificates machine-wide (for corporate TLS interception or private registries).",
  "ubuntu": "Dropping a PEM into `/usr/local/share/ca-certificates/` + `update-ca-certificates`."
 },
 {
  "kind": "UdevRulesConfig",
  "group": "runtime",
  "since": "v1.14",
  "desc": "Add udev rules (additive to the legacy `.machine.udev` field).",
  "ubuntu": "Files in `/etc/udev/rules.d/`."
 },
 {
  "kind": "UnattendedInstallConfig",
  "group": "runtime",
  "since": "v1.14",
  "desc": "Drive fully automated, hands-off installation (no interactive/maintenance step).",
  "ubuntu": "Ubuntu autoinstall (cloud-init `autoinstall`) / preseed."
 },
 {
  "kind": "UserVolumeConfig",
  "group": "block",
  "since": "v1.10",
  "desc": "Carve a user-defined volume out of a selected disk (CEL selector), pick size and filesystem (ext4/xfs, btrfs in v1.14). Mounted under /var/mnt.",
  "ubuntu": "`parted` + `mkfs` + an `/etc/fstab` mount you'd script yourself.",
  "lesson": {
   "label": "Lesson 3: User volumes",
   "href": "../storage/lessons/03-user-volumes.md"
  }
 },
 {
  "kind": "VLANConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Create 802.1Q VLAN sub-interfaces on a parent link.",
  "ubuntu": "`ip link add link eth0 name eth0.10 type vlan`, netplan `vlans:`."
 },
 {
  "kind": "VRFConfig",
  "group": "network",
  "since": "v1.13",
  "desc": "Create a VRF (virtual routing & forwarding) device to isolate a routing table.",
  "ubuntu": "`ip link add type vrf` + `ip vrf`."
 },
 {
  "kind": "VethConfig",
  "group": "network",
  "since": "v1.14",
  "desc": "Create a veth (virtual ethernet) pair \u2014 two linked interfaces, typically to wire a namespace/bridge together.",
  "ubuntu": "`ip link add veth0 type veth peer name veth1`."
 },
 {
  "kind": "VolumeConfig",
  "group": "block",
  "since": "v1.8",
  "desc": "Customize built-in system volumes (EPHEMERAL, and per-service overrides for CRI/kubelet/etcd): disk selector, size, encryption. One-time provisioning for system volumes.",
  "ubuntu": "Partitioning + `/etc/fstab` for the OS disks (done by the installer).",
  "lesson": {
   "label": "Lesson 2: The volume model",
   "href": "../storage/lessons/02-volume-model.md"
  }
 },
 {
  "kind": "WatchdogTimerConfig",
  "group": "runtime",
  "since": "v1.7",
  "desc": "Arm a hardware watchdog so a wedged node auto-reboots.",
  "ubuntu": "`watchdog`/`systemd` `RuntimeWatchdogSec`."
 },
 {
  "kind": "WireguardConfig",
  "group": "network",
  "since": "v1.12",
  "desc": "Manually configure a WireGuard interface (peers, keys, allowed IPs) as a plain overlay \u2014 distinct from KubeSpan.",
  "ubuntu": "`wg-quick` / `wg setconf`, netplan `tunnels: mode: wireguard`."
 },
 {
  "kind": "ZswapConfig",
  "group": "block",
  "since": "v1.11",
  "desc": "Enable zswap \u2014 a compressed RAM cache in front of swap devices.",
  "ubuntu": "`zswap.enabled=1` kernel params / `/sys/module/zswap`.",
  "lesson": {
   "label": "Lesson 5: Swap & zswap",
   "href": "../storage/lessons/05-swap-and-zswap.md"
  }
 }
];

window.TALOS_V1ALPHA1 = {
 "machine": [
  {
   "path": ".machine.type",
   "field": "type",
   "type": "string",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | Defines the role of the machine within the cluster. **Control Plane** Control Plane node type designates the node as a control plane member. This means it will host etcd along with the Kubernetes controlplane components such "
  },
  {
   "path": ".machine.token",
   "field": "token",
   "type": "string",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | The `token` is used by a machine to join the PKI of the cluster. Using this token, a machine will create a certificate signing request (CSR), and request a certificate that will be used as its' identity."
  },
  {
   "path": ".machine.ca",
   "field": "ca",
   "type": "*x509.PEMEncodedCertificateAndKey",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | The root certificate authority of the PKI. It is composed of a base64 encoded `crt` and `key`. name: machine CA example schema: type: object additionalProperties: false properties: crt: type: string key: type: string"
  },
  {
   "path": ".machine.acceptedCAs",
   "field": "acceptedCAs",
   "type": "[]*x509.PEMEncodedCertificate",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | The certificates issued by certificate authorities are accepted in addition to issuing 'ca'. It is composed of a base64 encoded `crt``. schema: type: object additionalProperties: false properties: crt: type: string"
  },
  {
   "path": ".machine.certSANs",
   "field": "certSANs",
   "type": "[]string",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | Extra certificate subject alternative names for the machine's certificate. By default, all non-loopback interface IPs are automatically added to the certificate's SANs."
  },
  {
   "path": ".machine.controlPlane",
   "field": "controlPlane",
   "type": "*MachineControlPlaneConfig",
   "deprecated": true,
   "note": "Deprecated: Use `KubeControllerManagerConfig`/`KubeSchedulerConfig` instead.",
   "replacedBy": [
    "KubeControllerManagerConfig",
    "KubeSchedulerConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.controlPlane.controllerManager",
     "field": "controllerManager",
     "type": "*MachineControllerManagerConfig",
     "deprecated": true,
     "note": "Deprecated: Use `KubeControllerManagerConfig` instead.",
     "replacedBy": [
      "KubeControllerManagerConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.controlPlane.controllerManager.disabled",
       "field": "disabled",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Disable kube-controller-manager on the node."
      }
     ]
    },
    {
     "path": ".machine.controlPlane.scheduler",
     "field": "scheduler",
     "type": "*MachineSchedulerConfig",
     "deprecated": true,
     "note": "Deprecated: Use `KubeSchedulerConfig` instead.",
     "replacedBy": [
      "KubeSchedulerConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.controlPlane.scheduler.disabled",
       "field": "disabled",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Disable kube-scheduler on the node."
      }
     ]
    }
   ]
  },
  {
   "path": ".machine.kubelet",
   "field": "kubelet",
   "type": "*KubeletConfig",
   "deprecated": true,
   "note": "Deprecated: Use `KubeletConfig` instead.",
   "replacedBy": [
    "KubeletConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.kubelet.image",
     "field": "image",
     "type": "string",
     "deprecated": true,
     "note": "Deprecated: use `KubeletConfig` instead.",
     "replacedBy": [
      "KubeletConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.kubelet.clusterDNS",
     "field": "clusterDNS",
     "type": "[]string",
     "deprecated": true,
     "note": "Deprecated: use `KubeletConfig` instead.",
     "replacedBy": [
      "KubeletConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.kubelet.extraArgs",
     "field": "extraArgs",
     "type": "meta.Args",
     "deprecated": true,
     "note": "Deprecated: use `KubeletConfig` instead.",
     "replacedBy": [
      "KubeletConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.kubelet.extraMounts",
     "field": "extraMounts",
     "type": "[]ExtraMount",
     "deprecated": true,
     "note": "Deprecated: removed in multi-doc config.",
     "replacedBy": [],
     "desc": "",
     "children": [
      {
       "path": ".machine.kubelet.extraMounts.destination",
       "field": "destination",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Destination is the absolute path where the mount will be placed in the container."
      },
      {
       "path": ".machine.kubelet.extraMounts.type",
       "field": "type",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Type specifies the mount kind."
      },
      {
       "path": ".machine.kubelet.extraMounts.source",
       "field": "source",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Source specifies the source path of the mount."
      },
      {
       "path": ".machine.kubelet.extraMounts.options",
       "field": "options",
       "type": "[]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Options are fstab style mount options."
      },
      {
       "path": ".machine.kubelet.extraMounts.uidMappings",
       "field": "uidMappings",
       "type": "[]LinuxIDMapping",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | UID/GID mappings used for changing file owners w/o calling chown, fs should support it. Every mount point could have its own mapping."
      },
      {
       "path": ".machine.kubelet.extraMounts.gidMappings",
       "field": "gidMappings",
       "type": "[]LinuxIDMapping",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | UID/GID mappings used for changing file owners w/o calling chown, fs should support it. Every mount point could have its own mapping."
      }
     ]
    },
    {
     "path": ".machine.kubelet.extraConfig",
     "field": "extraConfig",
     "type": "meta.Unstructured",
     "deprecated": true,
     "note": "Deprecated: use `KubeletConfig` instead.",
     "replacedBy": [
      "KubeletConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.kubelet.credentialProviderConfig",
     "field": "credentialProviderConfig",
     "type": "meta.Unstructured",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `KubeletCredentialProviderConfig` field is used to provide kubelet credential configuration. schema: type: object"
    },
    {
     "path": ".machine.kubelet.defaultRuntimeSeccompProfileEnabled",
     "field": "defaultRuntimeSeccompProfileEnabled",
     "type": "*bool",
     "deprecated": true,
     "note": "Deprecated: use `KubeletConfig` instead.",
     "replacedBy": [
      "KubeletConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.kubelet.registerWithFQDN",
     "field": "registerWithFQDN",
     "type": "*bool",
     "deprecated": true,
     "note": "Deprecated: use `KubeNodeConfig` instead.",
     "replacedBy": [
      "KubeNodeConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.kubelet.nodeIP",
     "field": "nodeIP",
     "type": "*KubeletNodeIPConfig",
     "deprecated": true,
     "note": "Deprecated: use `KubeNodeConfig` instead.",
     "replacedBy": [
      "KubeNodeConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.kubelet.nodeIP.validSubnets",
       "field": "validSubnets",
       "type": "[]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | The `validSubnets` field configures the networks to pick kubelet node IP from. For dual stack configuration, there should be two subnets: one for IPv4, another for IPv6. IPs can be excluded from the list by using negative mat"
      }
     ]
    },
    {
     "path": ".machine.kubelet.skipNodeRegistration",
     "field": "skipNodeRegistration",
     "type": "*bool",
     "deprecated": true,
     "note": "Deprecated: use `KubeNodeConfig` instead.",
     "replacedBy": [
      "KubeNodeConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.kubelet.disableManifestsDirectory",
     "field": "disableManifestsDirectory",
     "type": "*bool",
     "deprecated": true,
     "note": "Deprecated: locked to true in multi-doc config.",
     "replacedBy": [],
     "desc": ""
    }
   ]
  },
  {
   "path": ".machine.pods",
   "field": "pods",
   "type": "[]meta.Unstructured",
   "deprecated": true,
   "note": "Deprecated: Use `KubeStaticPodConfig` instead.",
   "replacedBy": [
    "KubeStaticPodConfig"
   ],
   "desc": ""
  },
  {
   "path": ".machine.network",
   "field": "network",
   "type": "*NetworkConfig",
   "deprecated": true,
   "note": "Deprecated: All fields within NetworkConfig are deprecated. Use multi-document network config types instead: HostnameConfig, NetworkDeviceConfig, ResolverConfig, StaticHostConfig, KubeSpanConfig.",
   "replacedBy": [
    "HostnameConfig",
    "KubeSpanConfig",
    "LinkConfig",
    "ResolverConfig",
    "StaticHostConfig"
   ],
   "desc": "HostnameConfig, NetworkDeviceConfig, ResolverConfig, StaticHostConfig, KubeSpanConfig.",
   "children": [
    {
     "path": ".machine.network.hostname",
     "field": "hostname",
     "type": "string",
     "deprecated": true,
     "note": "Deprecated: use `HostnameConfig` instead.",
     "replacedBy": [
      "HostnameConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.network.interfaces",
     "field": "interfaces",
     "type": "NetworkDeviceList",
     "deprecated": true,
     "note": "Deprecated: use multi-doc network config.",
     "replacedBy": [],
     "desc": ""
    },
    {
     "path": ".machine.network.nameservers",
     "field": "nameservers",
     "type": "[]string",
     "deprecated": true,
     "note": "Deprecated: Use `ResolverConfig` instead.",
     "replacedBy": [
      "ResolverConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.network.searchDomains",
     "field": "searchDomains",
     "type": "[]string",
     "deprecated": true,
     "note": "Deprecated: Use `ResolverConfig` instead.",
     "replacedBy": [
      "ResolverConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.network.extraHostEntries",
     "field": "extraHostEntries",
     "type": "[]*ExtraHost",
     "deprecated": true,
     "note": "Deprecated: Use `StaticHostConfig` instead.",
     "replacedBy": [
      "StaticHostConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.network.extraHostEntries.ip",
       "field": "ip",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: The IP of the host."
      },
      {
       "path": ".machine.network.extraHostEntries.aliases",
       "field": "aliases",
       "type": "[]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: The host alias."
      }
     ]
    },
    {
     "path": ".machine.network.kubespan",
     "field": "kubespan",
     "type": "*NetworkKubeSpan",
     "deprecated": true,
     "note": "Deprecated: Use `KubeSpanConfig` document instead.",
     "replacedBy": [
      "KubeSpanConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.network.kubespan.enabled",
       "field": "enabled",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Enable the KubeSpan feature. Cluster discovery should be enabled with .cluster.discovery.enabled for KubeSpan to be enabled."
      },
      {
       "path": ".machine.network.kubespan.advertiseKubernetesNetworks",
       "field": "advertiseKubernetesNetworks",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Control whether Kubernetes pod CIDRs are announced over KubeSpan from the node. If disabled, CNI handles encapsulating pod-to-pod traffic into some node-to-node tunnel, and KubeSpan handles the node-to-node traffic. If enable"
      },
      {
       "path": ".machine.network.kubespan.allowDownPeerBypass",
       "field": "allowDownPeerBypass",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Skip sending traffic via KubeSpan if the peer connection state is not up. This provides configurable choice between connectivity and security: either traffic is always forced to go via KubeSpan (even if Wireguard peer connect"
      },
      {
       "path": ".machine.network.kubespan.harvestExtraEndpoints",
       "field": "harvestExtraEndpoints",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | KubeSpan can collect and publish extra endpoints for each member of the cluster based on Wireguard endpoint information for each peer. This feature is disabled by default, don't enable it with high number of peers (>50) in th"
      },
      {
       "path": ".machine.network.kubespan.mtu",
       "field": "mtu",
       "type": "*uint32",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | KubeSpan link MTU size. Default value is 1420."
      },
      {
       "path": ".machine.network.kubespan.filters",
       "field": "filters",
       "type": "*KubeSpanFilters",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | KubeSpan advanced filtering of network addresses . Settings in this section are optional, and settings apply only to the node."
      }
     ]
    },
    {
     "path": ".machine.network.disableSearchDomain",
     "field": "disableSearchDomain",
     "type": "*bool",
     "deprecated": true,
     "note": "Deprecated: Use `ResolverConfig` instead.",
     "replacedBy": [
      "ResolverConfig"
     ],
     "desc": ""
    }
   ]
  },
  {
   "path": ".machine.disks",
   "field": "disks",
   "type": "[]*MachineDisk",
   "deprecated": true,
   "note": "Deprecated: Use 'UserVolumeConfig' instead.",
   "replacedBy": [
    "UserVolumeConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.disks.device",
     "field": "device",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: The name of the disk to use."
    },
    {
     "path": ".machine.disks.partitions",
     "field": "partitions",
     "type": "[]*DiskPartition",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: A list of partitions to create on the disk.",
     "children": [
      {
       "path": ".machine.disks.partitions.size",
       "field": "size",
       "type": "DiskSize",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > The size of partition: either bytes or human readable representation. If `size:` is omitted, the partition is sized to occupy the full disk. schema: type: integer"
      },
      {
       "path": ".machine.disks.partitions.mountpoint",
       "field": "mountpoint",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Where to mount the partition."
      }
     ]
    }
   ]
  },
  {
   "path": ".machine.install",
   "field": "install",
   "type": "*InstallConfig",
   "deprecated": true,
   "note": "Deprecated: Use the 'UnattendedInstall' multi-document config instead.",
   "replacedBy": [
    "UnattendedInstallConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.install.disk",
     "field": "disk",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The disk used for installations."
    },
    {
     "path": ".machine.install.diskSelector",
     "field": "diskSelector",
     "type": "*InstallDiskSelector",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Look up disk using disk attributes like model, size, serial and others. Always has priority over `disk`.",
     "children": [
      {
       "path": ".machine.install.diskSelector.size",
       "field": "size",
       "type": "*InstallDiskSizeMatcher",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Disk size. schema: type: string"
      },
      {
       "path": ".machine.install.diskSelector.name",
       "field": "name",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Disk name `/sys/block/<dev>/device/name`."
      },
      {
       "path": ".machine.install.diskSelector.model",
       "field": "model",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Disk model `/sys/block/<dev>/device/model`."
      },
      {
       "path": ".machine.install.diskSelector.serial",
       "field": "serial",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Disk serial number `/sys/block/<dev>/serial`."
      },
      {
       "path": ".machine.install.diskSelector.modalias",
       "field": "modalias",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Disk modalias `/sys/block/<dev>/device/modalias`."
      },
      {
       "path": ".machine.install.diskSelector.uuid",
       "field": "uuid",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Disk UUID `/sys/block/<dev>/uuid`."
      },
      {
       "path": ".machine.install.diskSelector.wwid",
       "field": "wwid",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Disk WWID `/sys/block/<dev>/wwid`."
      },
      {
       "path": ".machine.install.diskSelector.type",
       "field": "type",
       "type": "InstallDiskType",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: Disk Type. values:"
      },
      {
       "path": ".machine.install.diskSelector.busPath",
       "field": "busPath",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Disk bus path."
      }
     ]
    },
    {
     "path": ".machine.install.extraKernelArgs",
     "field": "extraKernelArgs",
     "type": "[]string",
     "deprecated": true,
     "note": "Deprecated: Use Image Factory/imager instead to build a proper installer.",
     "replacedBy": [],
     "desc": ""
    },
    {
     "path": ".machine.install.image",
     "field": "image",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Allows for supplying the image used to perform the installation. Image reference for each Talos release can be found on [GitHub releases page](https://github.com/siderolabs/talos/releases)."
    },
    {
     "path": ".machine.install.extensions",
     "field": "extensions",
     "type": "[]InstallExtensionConfig",
     "deprecated": true,
     "note": "Deprecated: Use custom `InstallImage` instead.",
     "replacedBy": [],
     "desc": "",
     "children": [
      {
       "path": ".machine.install.extensions.image",
       "field": "image",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: System extension image."
      }
     ]
    },
    {
     "path": ".machine.install.bootloader",
     "field": "bootloader",
     "type": "*bool",
     "deprecated": true,
     "note": "Deprecated: It never worked.",
     "replacedBy": [],
     "desc": ""
    },
    {
     "path": ".machine.install.wipe",
     "field": "wipe",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Indicates if the installation disk should be wiped at installation time. Defaults to `true`. values:"
    },
    {
     "path": ".machine.install.legacyBIOSSupport",
     "field": "legacyBIOSSupport",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Indicates if MBR partition should be marked as bootable (active). Should be enabled only for the systems with legacy BIOS that doesn't support GPT partitioning scheme."
    },
    {
     "path": ".machine.install.grubUseUKICmdline",
     "field": "grubUseUKICmdline",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Indicates if legacy GRUB bootloader should use kernel cmdline from the UKI instead of building it on the host. This changes the way cmdline is managed with GRUB bootloader to be more consistent with UKI/systemd-boot."
    }
   ]
  },
  {
   "path": ".machine.files",
   "field": "files",
   "type": "[]*MachineFile",
   "deprecated": true,
   "note": "Deprecated: Use dedicated configuration documents such as EtcFileConfig and CRICustomizationConfig instead.",
   "replacedBy": [
    "CRICustomizationConfig",
    "EtcFileConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.files.content",
     "field": "content",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: The contents of the file."
    },
    {
     "path": ".machine.files.permissions",
     "field": "permissions",
     "type": "FileMode",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: The file's permissions in octal. schema: type: integer"
    },
    {
     "path": ".machine.files.path",
     "field": "path",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: The path of the file."
    },
    {
     "path": ".machine.files.op",
     "field": "op",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: The operation to use values:"
    }
   ]
  },
  {
   "path": ".machine.env",
   "field": "env",
   "type": "Env",
   "deprecated": true,
   "note": "Deprecated: Use 'EnvironmentConfig' instead.",
   "replacedBy": [
    "EnvironmentConfig"
   ],
   "desc": ""
  },
  {
   "path": ".machine.time",
   "field": "time",
   "type": "*TimeConfig",
   "deprecated": true,
   "note": "Deprecated: Use 'TimeSyncConfig' instead.",
   "replacedBy": [
    "TimeSyncConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.time.disabled",
     "field": "disabled",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Indicates if the time service is disabled for the machine. Defaults to `false`."
    },
    {
     "path": ".machine.time.servers",
     "field": "servers",
     "type": "[]string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Specifies time (NTP) servers to use for setting the system time. Defaults to `time.cloudflare.com`. Talos can also sync to the PTP time source (e.g provided by the hypervisor), provide the path to the PTP device as \"/dev/ptp0"
    },
    {
     "path": ".machine.time.bootTimeout",
     "field": "bootTimeout",
     "type": "time.Duration",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Specifies the timeout when the node time is considered to be in sync unlocking the boot sequence. NTP sync will be still running in the background. Defaults to \"infinity\" (waiting forever for time sync) schema: type: string p"
    }
   ]
  },
  {
   "path": ".machine.sysctls",
   "field": "sysctls",
   "type": "map[string]string",
   "deprecated": true,
   "note": "Deprecated: Use 'SysctlConfig' instead.",
   "replacedBy": [
    "SysctlConfig"
   ],
   "desc": ""
  },
  {
   "path": ".machine.sysfs",
   "field": "sysfs",
   "type": "map[string]string",
   "deprecated": true,
   "note": "Deprecated: Use 'SysfsConfig' instead.",
   "replacedBy": [
    "SysfsConfig"
   ],
   "desc": ""
  },
  {
   "path": ".machine.registries",
   "field": "registries",
   "type": "RegistriesConfig",
   "deprecated": true,
   "note": "Deprecated: Use `Registry*Config` instead.",
   "replacedBy": [
    "RegistryAuthConfig",
    "RegistryMirrorConfig",
    "RegistryTLSConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.registries.mirrors",
     "field": "mirrors",
     "type": "map[string]*RegistryMirrorConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Specifies mirror configuration for each registry host namespace. This setting allows to configure local pull-through caching registires, air-gapped installations, etc. For example, when pulling an image with the reference `ex"
    },
    {
     "path": ".machine.registries.config",
     "field": "config",
     "type": "map[string]*RegistryConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Specifies TLS & auth configuration for HTTPS image registries. Mutual TLS can be enabled with 'clientIdentity' option. The full hostname and port (if not using a default port 443) should be used as the key. The fallback key `"
    }
   ]
  },
  {
   "path": ".machine.systemDiskEncryption",
   "field": "systemDiskEncryption",
   "type": "*SystemDiskEncryptionConfig",
   "deprecated": true,
   "note": "Deprecated: Use `VolumeConfig` instead.",
   "replacedBy": [
    "VolumeConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.systemDiskEncryption.state",
     "field": "state",
     "type": "*EncryptionConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | State partition encryption.",
     "children": [
      {
       "path": ".machine.systemDiskEncryption.state.provider",
       "field": "provider",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Encryption provider to use for the encryption."
      },
      {
       "path": ".machine.systemDiskEncryption.state.keys",
       "field": "keys",
       "type": "[]*EncryptionKey",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Defines the encryption keys generation and storage method."
      },
      {
       "path": ".machine.systemDiskEncryption.state.cipher",
       "field": "cipher",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Cipher kind to use for the encryption. Depends on the encryption provider. values:"
      },
      {
       "path": ".machine.systemDiskEncryption.state.keySize",
       "field": "keySize",
       "type": "uint",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Defines the encryption key length."
      },
      {
       "path": ".machine.systemDiskEncryption.state.blockSize",
       "field": "blockSize",
       "type": "uint64",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Defines the encryption sector size."
      },
      {
       "path": ".machine.systemDiskEncryption.state.options",
       "field": "options",
       "type": "[]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Additional --perf parameters for the LUKS2 encryption. values: []string{\"no_read_workqueue\",\"no_write_workqueue\"}"
      }
     ]
    },
    {
     "path": ".machine.systemDiskEncryption.ephemeral",
     "field": "ephemeral",
     "type": "*EncryptionConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Ephemeral partition encryption.",
     "children": [
      {
       "path": ".machine.systemDiskEncryption.ephemeral.provider",
       "field": "provider",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Encryption provider to use for the encryption."
      },
      {
       "path": ".machine.systemDiskEncryption.ephemeral.keys",
       "field": "keys",
       "type": "[]*EncryptionKey",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Defines the encryption keys generation and storage method."
      },
      {
       "path": ".machine.systemDiskEncryption.ephemeral.cipher",
       "field": "cipher",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Cipher kind to use for the encryption. Depends on the encryption provider. values:"
      },
      {
       "path": ".machine.systemDiskEncryption.ephemeral.keySize",
       "field": "keySize",
       "type": "uint",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Defines the encryption key length."
      },
      {
       "path": ".machine.systemDiskEncryption.ephemeral.blockSize",
       "field": "blockSize",
       "type": "uint64",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Defines the encryption sector size."
      },
      {
       "path": ".machine.systemDiskEncryption.ephemeral.options",
       "field": "options",
       "type": "[]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: > Additional --perf parameters for the LUKS2 encryption. values: []string{\"no_read_workqueue\",\"no_write_workqueue\"}"
      }
     ]
    }
   ]
  },
  {
   "path": ".machine.features",
   "field": "features",
   "type": "*FeaturesConfig",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | Features describe individual Talos features that can be switched on or off.",
   "children": [
    {
     "path": ".machine.features.rbac",
     "field": "rbac",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": ""
    },
    {
     "path": ".machine.features.stableHostname",
     "field": "stableHostname",
     "type": "*bool",
     "deprecated": true,
     "note": "Deprecated: use HostConfig instead.",
     "replacedBy": [
      "HostnameConfig"
     ],
     "desc": ""
    },
    {
     "path": ".machine.features.kubernetesTalosAPIAccess",
     "field": "kubernetesTalosAPIAccess",
     "type": "*KubernetesTalosAPIAccessConfig",
     "deprecated": true,
     "note": "Deprecated: use KubeTalosAPIAccessConfig instead.",
     "replacedBy": [
      "KubeTalosAPIAccessConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.features.kubernetesTalosAPIAccess.enabled",
       "field": "enabled",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Enable Talos API access from Kubernetes pods."
      },
      {
       "path": ".machine.features.kubernetesTalosAPIAccess.allowedRoles",
       "field": "allowedRoles",
       "type": "[]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | The list of Talos API roles which can be granted for access from Kubernetes pods. Empty list means that no roles can be granted, so access is blocked."
      },
      {
       "path": ".machine.features.kubernetesTalosAPIAccess.allowedKubernetesNamespaces",
       "field": "allowedKubernetesNamespaces",
       "type": "[]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | The list of Kubernetes namespaces Talos API access is available from."
      }
     ]
    },
    {
     "path": ".machine.features.apidCheckExtKeyUsage",
     "field": "apidCheckExtKeyUsage",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": ""
    },
    {
     "path": ".machine.features.diskQuotaSupport",
     "field": "diskQuotaSupport",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Enable XFS project quota support for EPHEMERAL partition and user disks. Also enables kubelet tracking of ephemeral disk usage in the kubelet via quota."
    },
    {
     "path": ".machine.features.kubePrism",
     "field": "kubePrism",
     "type": "*KubePrism",
     "deprecated": true,
     "note": "Deprecated: Use KubePrismConfig document instead.",
     "replacedBy": [
      "KubePrismConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.features.kubePrism.enabled",
       "field": "enabled",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Enable KubePrism support - will start local load balancing proxy."
      },
      {
       "path": ".machine.features.kubePrism.port",
       "field": "port",
       "type": "int",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | KubePrism port."
      }
     ]
    },
    {
     "path": ".machine.features.hostDNS",
     "field": "hostDNS",
     "type": "*HostDNSConfig",
     "deprecated": true,
     "note": "Deprecated: Use ResolverConfig document instead.",
     "replacedBy": [
      "ResolverConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.features.hostDNS.enabled",
       "field": "enabled",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Enable host DNS caching resolver."
      },
      {
       "path": ".machine.features.hostDNS.forwardKubeDNSToHost",
       "field": "forwardKubeDNSToHost",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Use the host DNS resolver as upstream for Kubernetes CoreDNS pods. When enabled, CoreDNS pods use host DNS server as the upstream DNS (instead of using configured upstream DNS resolvers directly)."
      },
      {
       "path": ".machine.features.hostDNS.resolveMemberNames",
       "field": "resolveMemberNames",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Resolve member hostnames using the host DNS resolver. When enabled, cluster member hostnames and node names are resolved using the host DNS resolver. This requires service discovery to be enabled."
      }
     ]
    },
    {
     "path": ".machine.features.imageCache",
     "field": "imageCache",
     "type": "*ImageCacheConfig",
     "deprecated": true,
     "note": "Deprecated: Use ImageCacheConfig document instead.",
     "replacedBy": [
      "ImageCacheConfig"
     ],
     "desc": "",
     "children": [
      {
       "path": ".machine.features.imageCache.localEnabled",
       "field": "localEnabled",
       "type": "*bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Enable local image cache."
      }
     ]
    },
    {
     "path": ".machine.features.nodeAddressSortAlgorithm",
     "field": "nodeAddressSortAlgorithm",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Select the node address sort algorithm. The 'v1' algorithm sorts addresses by the address itself. The 'v2' algorithm prefers more specific prefixes. If unset, defaults to 'v1'."
    }
   ]
  },
  {
   "path": ".machine.udev",
   "field": "udev",
   "type": "*UdevConfig",
   "deprecated": true,
   "note": "Deprecated: Use `UdevRulesConfig` instead.",
   "replacedBy": [
    "UdevRulesConfig"
   ],
   "desc": "description: | Configures the udev system.",
   "children": [
    {
     "path": ".machine.udev.rules",
     "field": "rules",
     "type": "[]string",
     "deprecated": true,
     "note": "Deprecated: Use `UdevRulesConfig` instead.",
     "replacedBy": [
      "UdevRulesConfig"
     ],
     "desc": "description: | List of udev rules to apply to the udev system"
    }
   ]
  },
  {
   "path": ".machine.logging",
   "field": "logging",
   "type": "*LoggingConfig",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | Configures the logging system.",
   "children": [
    {
     "path": ".machine.logging.destinations",
     "field": "destinations",
     "type": "[]LoggingDestination",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Logging destination.",
     "children": [
      {
       "path": ".machine.logging.destinations.endpoint",
       "field": "endpoint",
       "type": "*Endpoint",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Where to send logs. Supported protocols are \"tcp\" and \"udp\"."
      },
      {
       "path": ".machine.logging.destinations.format",
       "field": "format",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Logs format. values:"
      },
      {
       "path": ".machine.logging.destinations.extraTags",
       "field": "extraTags",
       "type": "map[string]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Extra tags (key-value) pairs to attach to every log message sent."
      }
     ]
    }
   ]
  },
  {
   "path": ".machine.kernel",
   "field": "kernel",
   "type": "*KernelConfig",
   "deprecated": true,
   "note": "Deprecated: Use 'KernelModuleConfig' instead.",
   "replacedBy": [
    "KernelModuleConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".machine.kernel.modules",
     "field": "modules",
     "type": "[]*KernelModuleConfig",
     "deprecated": true,
     "note": "Deprecated: Use multi-doc `KernelModuleConfig` instead.",
     "replacedBy": [
      "KernelModuleConfig"
     ],
     "desc": "description: | Kernel modules to load.",
     "children": [
      {
       "path": ".machine.kernel.modules.name",
       "field": "name",
       "type": "string",
       "deprecated": true,
       "note": "Deprecated: Use multi-doc `KernelModuleConfig` instead.",
       "replacedBy": [
        "KernelModuleConfig"
       ],
       "desc": "description: | Module name."
      },
      {
       "path": ".machine.kernel.modules.parameters",
       "field": "parameters",
       "type": "[]string",
       "deprecated": true,
       "note": "Deprecated: Use multi-doc `KernelModuleConfig` instead.",
       "replacedBy": [
        "KernelModuleConfig"
       ],
       "desc": "description: | Module parameters, changes applied after reboot."
      }
     ]
    }
   ]
  },
  {
   "path": ".machine.seccompProfiles",
   "field": "seccompProfiles",
   "type": "[]*MachineSeccompProfile",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | Configures the seccomp profiles for the machine.",
   "children": [
    {
     "path": ".machine.seccompProfiles.name",
     "field": "name",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `name` field is used to provide the file name of the seccomp profile."
    },
    {
     "path": ".machine.seccompProfiles.value",
     "field": "value",
     "type": "meta.Unstructured",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `value` field is used to provide the seccomp profile. schema: type: object"
    }
   ]
  },
  {
   "path": ".machine.baseRuntimeSpecOverrides",
   "field": "baseRuntimeSpecOverrides",
   "type": "meta.Unstructured",
   "deprecated": true,
   "note": "Deprecated: Use the CRIBaseRuntimeSpecConfig configuration document instead.",
   "replacedBy": [
    "CRIBaseRuntimeSpecConfig"
   ],
   "desc": ""
  },
  {
   "path": ".machine.nodeLabels",
   "field": "nodeLabels",
   "type": "map[string]string",
   "deprecated": true,
   "note": "Deprecated: use `KubeNodeConfig` instead.",
   "replacedBy": [
    "KubeNodeConfig"
   ],
   "desc": ""
  },
  {
   "path": ".machine.nodeAnnotations",
   "field": "nodeAnnotations",
   "type": "map[string]string",
   "deprecated": true,
   "note": "Deprecated: use `KubeNodeConfig` instead.",
   "replacedBy": [
    "KubeNodeConfig"
   ],
   "desc": ""
  },
  {
   "path": ".machine.nodeTaints",
   "field": "nodeTaints",
   "type": "map[string]string",
   "deprecated": true,
   "note": "Deprecated: use `KubeNodeConfig` instead.",
   "replacedBy": [
    "KubeNodeConfig"
   ],
   "desc": ""
  }
 ],
 "cluster": [
  {
   "path": ".cluster.id",
   "field": "id",
   "type": "string",
   "deprecated": true,
   "note": "Deprecated: Use 'DiscoveryIdentityConfig' document instead.",
   "replacedBy": [
    "DiscoveryIdentityConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.secret",
   "field": "secret",
   "type": "string",
   "deprecated": true,
   "note": "Deprecated: Use 'DiscoveryIdentityConfig' document instead.",
   "replacedBy": [
    "DiscoveryIdentityConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.controlPlane",
   "field": "controlPlane",
   "type": "*ControlPlaneConfig",
   "deprecated": true,
   "note": "Deprecated: Use `KubeClusterConfig` instead.",
   "replacedBy": [
    "KubeClusterConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".cluster.controlPlane.endpoint",
     "field": "endpoint",
     "type": "*Endpoint",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Endpoint is the canonical controlplane endpoint, which can be an IP address or a DNS hostname. It is single-valued, and may optionally include a port number. schema: type: string format: uri pattern: \"^https://\"",
     "children": []
    },
    {
     "path": ".cluster.controlPlane.localAPIServerPort",
     "field": "localAPIServerPort",
     "type": "int",
     "deprecated": true,
     "note": "Deprecated: Use `KubeAPIServerConfig` instead.",
     "replacedBy": [
      "KubeAPIServerConfig"
     ],
     "desc": ""
    }
   ]
  },
  {
   "path": ".cluster.clusterName",
   "field": "clusterName",
   "type": "string",
   "deprecated": true,
   "note": "Deprecated: Use `KubeClusterConfig` instead.",
   "replacedBy": [
    "KubeClusterConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.network",
   "field": "network",
   "type": "*ClusterNetworkConfig",
   "deprecated": true,
   "note": "Deprecated: Use `KubeNetworkConfig` and `KubeFlannelCNIConfig` instead.",
   "replacedBy": [
    "KubeFlannelCNIConfig",
    "KubeNetworkConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".cluster.network.cni",
     "field": "cni",
     "type": "*CNIConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The CNI used. Composed of \"name\" and \"urls\". The \"name\" key supports the following options: \"flannel\", \"custom\", and \"none\". \"flannel\" uses Talos-managed Flannel CNI, and that's the default option. \"custom\" uses custom manife",
     "children": [
      {
       "path": ".cluster.network.cni.name",
       "field": "name",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Name of CNI to use. values:"
      },
      {
       "path": ".cluster.network.cni.urls",
       "field": "urls",
       "type": "[]string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | URLs containing manifests to apply for the CNI. Should be present for \"custom\", must be empty for \"flannel\" and \"none\"."
      },
      {
       "path": ".cluster.network.cni.flannel",
       "field": "flannel",
       "type": "*FlannelCNIConfig",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Flannel configuration options."
      }
     ]
    },
    {
     "path": ".cluster.network.dnsDomain",
     "field": "dnsDomain",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The domain used by Kubernetes DNS. The default is `cluster.local`"
    },
    {
     "path": ".cluster.network.podSubnets",
     "field": "podSubnets",
     "type": "[]string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The pod subnet CIDR. []string{\"10.244.0.0/16\"}"
    },
    {
     "path": ".cluster.network.serviceSubnets",
     "field": "serviceSubnets",
     "type": "[]string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The service subnet CIDR. []string{\"10.96.0.0/12\"}"
    }
   ]
  },
  {
   "path": ".cluster.token",
   "field": "token",
   "type": "string",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | The [bootstrap token](https://kubernetes.io/docs/reference/access-authn-authz/bootstrap-tokens/) used to join the cluster."
  },
  {
   "path": ".cluster.aescbcEncryptionSecret",
   "field": "aescbcEncryptionSecret",
   "type": "string",
   "deprecated": true,
   "note": "Deprecated: Use `KubeEtcdEncryptionConfig` instead.",
   "replacedBy": [
    "KubeEtcdEncryptionConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.secretboxEncryptionSecret",
   "field": "secretboxEncryptionSecret",
   "type": "string",
   "deprecated": true,
   "note": "Deprecated: Use `KubeEtcdEncryptionConfig` instead.",
   "replacedBy": [
    "KubeEtcdEncryptionConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.ca",
   "field": "ca",
   "type": "*x509.PEMEncodedCertificateAndKey",
   "deprecated": true,
   "note": "Deprecated: Use `KubeAPIServerCAConfig` instead.",
   "replacedBy": [
    "KubeAPIServerCAConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.acceptedCAs",
   "field": "acceptedCAs",
   "type": "[]*x509.PEMEncodedCertificate",
   "deprecated": true,
   "note": "Deprecated: Use `KubeAPIServerCAConfig` instead.",
   "replacedBy": [
    "KubeAPIServerCAConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.aggregatorCA",
   "field": "aggregatorCA",
   "type": "*x509.PEMEncodedCertificateAndKey",
   "deprecated": true,
   "note": "Deprecated: Use `KubeAPIServerAggregatorCAConfig` instead.",
   "replacedBy": [
    "KubeAggregatorCAConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.serviceAccount",
   "field": "serviceAccount",
   "type": "*x509.PEMEncodedKey",
   "deprecated": true,
   "note": "Deprecated: Use `KubeServiceAccountConfig` instead.",
   "replacedBy": [
    "KubeServiceAccountConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.apiServer",
   "field": "apiServer",
   "type": "*APIServerConfig",
   "deprecated": true,
   "note": "Deprecated: Use `KubeAPIServerConfig` instead.",
   "replacedBy": [
    "KubeAPIServerConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".cluster.apiServer.image",
     "field": "image",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The container image used in the API server manifest."
    },
    {
     "path": ".cluster.apiServer.extraArgs",
     "field": "extraArgs",
     "type": "meta.Args",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra arguments to supply to the API server. schema: type: object additionalProperties: oneOf: items: type: string"
    },
    {
     "path": ".cluster.apiServer.extraVolumes",
     "field": "extraVolumes",
     "type": "[]VolumeMountConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra volumes to mount to the API server static pod.",
     "children": [
      {
       "path": ".cluster.apiServer.extraVolumes.hostPath",
       "field": "hostPath",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Path on the host."
      },
      {
       "path": ".cluster.apiServer.extraVolumes.mountPath",
       "field": "mountPath",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Path in the container."
      },
      {
       "path": ".cluster.apiServer.extraVolumes.readonly",
       "field": "readonly",
       "type": "bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Mount the volume read only."
      }
     ]
    },
    {
     "path": ".cluster.apiServer.env",
     "field": "env",
     "type": "Env",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `env` field allows for the addition of environment variables for the control plane component. schema: type: object patternProperties: \".*\": type: string"
    },
    {
     "path": ".cluster.apiServer.certSANs",
     "field": "certSANs",
     "type": "[]string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra certificate subject alternative names for the API server's certificate."
    },
    {
     "path": ".cluster.apiServer.disablePodSecurityPolicy",
     "field": "disablePodSecurityPolicy",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": ""
    },
    {
     "path": ".cluster.apiServer.admissionControl",
     "field": "admissionControl",
     "type": "AdmissionPluginConfigList",
     "deprecated": true,
     "note": "Deprecated: Use `KubeAdmissionControlConfig` instead.",
     "replacedBy": [
      "KubeAdmissionControlConfig"
     ],
     "desc": ""
    },
    {
     "path": ".cluster.apiServer.auditPolicy",
     "field": "auditPolicy",
     "type": "meta.Unstructured",
     "deprecated": true,
     "note": "Deprecated: Use `KubeAuditPolicyConfig` instead.",
     "replacedBy": [
      "KubeAuditPolicyConfig"
     ],
     "desc": ""
    },
    {
     "path": ".cluster.apiServer.resources",
     "field": "resources",
     "type": "*ResourcesConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Configure the API server resources. schema: type: object"
    },
    {
     "path": ".cluster.apiServer.authorizationConfig",
     "field": "authorizationConfig",
     "type": "AuthorizationConfigAuthorizerConfigList",
     "deprecated": true,
     "note": "Deprecated: Use `KubeAuthorizerConfig` instead.",
     "replacedBy": [
      "KubeAuthorizerConfig"
     ],
     "desc": ""
    }
   ]
  },
  {
   "path": ".cluster.controllerManager",
   "field": "controllerManager",
   "type": "*ControllerManagerConfig",
   "deprecated": true,
   "note": "Deprecated: Use `KubeControllerManagerConfig` instead.",
   "replacedBy": [
    "KubeControllerManagerConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".cluster.controllerManager.image",
     "field": "image",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The container image used in the controller manager manifest."
    },
    {
     "path": ".cluster.controllerManager.extraArgs",
     "field": "extraArgs",
     "type": "meta.Args",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra arguments to supply to the controller manager. schema: type: object additionalProperties: oneOf: items: type: string"
    },
    {
     "path": ".cluster.controllerManager.extraVolumes",
     "field": "extraVolumes",
     "type": "[]VolumeMountConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra volumes to mount to the controller manager static pod.",
     "children": [
      {
       "path": ".cluster.controllerManager.extraVolumes.hostPath",
       "field": "hostPath",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Path on the host."
      },
      {
       "path": ".cluster.controllerManager.extraVolumes.mountPath",
       "field": "mountPath",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Path in the container."
      },
      {
       "path": ".cluster.controllerManager.extraVolumes.readonly",
       "field": "readonly",
       "type": "bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Mount the volume read only."
      }
     ]
    },
    {
     "path": ".cluster.controllerManager.env",
     "field": "env",
     "type": "Env",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `env` field allows for the addition of environment variables for the control plane component. schema: type: object patternProperties: \".*\": type: string"
    },
    {
     "path": ".cluster.controllerManager.resources",
     "field": "resources",
     "type": "*ResourcesConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Configure the controller manager resources. schema: type: object"
    }
   ]
  },
  {
   "path": ".cluster.proxy",
   "field": "proxy",
   "type": "*ProxyConfig",
   "deprecated": true,
   "note": "Deprecated: use `KubeProxyConfig` instead.",
   "replacedBy": [
    "KubeProxyConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".cluster.proxy.disabled",
     "field": "disabled",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Disable kube-proxy deployment on cluster bootstrap."
    },
    {
     "path": ".cluster.proxy.image",
     "field": "image",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The container image used in the kube-proxy manifest."
    },
    {
     "path": ".cluster.proxy.mode",
     "field": "mode",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | proxy mode of kube-proxy. The default is 'iptables'."
    },
    {
     "path": ".cluster.proxy.extraArgs",
     "field": "extraArgs",
     "type": "meta.Args",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra arguments to supply to kube-proxy. schema: type: object additionalProperties: oneOf: items: type: string"
    }
   ]
  },
  {
   "path": ".cluster.scheduler",
   "field": "scheduler",
   "type": "*SchedulerConfig",
   "deprecated": true,
   "note": "Deprecated: Use `KubeSchedulerConfig` instead.",
   "replacedBy": [
    "KubeSchedulerConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".cluster.scheduler.image",
     "field": "image",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The container image used in the scheduler manifest."
    },
    {
     "path": ".cluster.scheduler.extraArgs",
     "field": "extraArgs",
     "type": "meta.Args",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra arguments to supply to the scheduler. schema: type: object additionalProperties: oneOf: items: type: string"
    },
    {
     "path": ".cluster.scheduler.extraVolumes",
     "field": "extraVolumes",
     "type": "[]VolumeMountConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra volumes to mount to the scheduler static pod.",
     "children": [
      {
       "path": ".cluster.scheduler.extraVolumes.hostPath",
       "field": "hostPath",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Path on the host."
      },
      {
       "path": ".cluster.scheduler.extraVolumes.mountPath",
       "field": "mountPath",
       "type": "string",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Path in the container."
      },
      {
       "path": ".cluster.scheduler.extraVolumes.readonly",
       "field": "readonly",
       "type": "bool",
       "deprecated": false,
       "note": "",
       "replacedBy": [],
       "desc": "description: | Mount the volume read only."
      }
     ]
    },
    {
     "path": ".cluster.scheduler.env",
     "field": "env",
     "type": "Env",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `env` field allows for the addition of environment variables for the control plane component. schema: type: object patternProperties: \".*\": type: string"
    },
    {
     "path": ".cluster.scheduler.resources",
     "field": "resources",
     "type": "*ResourcesConfig",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Configure the scheduler resources. schema: type: object"
    },
    {
     "path": ".cluster.scheduler.config",
     "field": "config",
     "type": "meta.Unstructured",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Specify custom kube-scheduler configuration. schema: type: object"
    }
   ]
  },
  {
   "path": ".cluster.discovery",
   "field": "discovery",
   "type": "*ClusterDiscoveryConfig",
   "deprecated": true,
   "note": "Deprecated: Use 'DiscoveryServiceConfig' instead",
   "replacedBy": [
    "DiscoveryServiceConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".cluster.discovery.enabled",
     "field": "enabled",
     "type": "*bool",
     "deprecated": true,
     "note": "Deprecated: Use 'DiscoveryServiceConfig' document instead.",
     "replacedBy": [
      "DiscoveryServiceConfig"
     ],
     "desc": "description: | Enable the cluster membership discovery feature. Cluster discovery is based on individual registries which are configured under the registries field."
    },
    {
     "path": ".cluster.discovery.registries",
     "field": "registries",
     "type": "DiscoveryRegistriesConfig",
     "deprecated": true,
     "note": "Deprecated: Use 'DiscoveryServiceConfig' document instead.",
     "replacedBy": [
      "DiscoveryServiceConfig"
     ],
     "desc": "description: | Configure registries used for cluster member discovery.",
     "children": [
      {
       "path": ".cluster.discovery.registries.kubernetes",
       "field": "kubernetes",
       "type": "RegistryKubernetesConfig",
       "deprecated": true,
       "note": "Deprecated: Use 'DiscoveryServiceConfig' document instead.",
       "replacedBy": [
        "DiscoveryServiceConfig"
       ],
       "desc": "description: | Kubernetes registry uses Kubernetes API server to discover cluster members and stores additional information as annotations on the Node resources. This feature is deprecated as it is not compatible with Kubernetes 1.32+. See "
      },
      {
       "path": ".cluster.discovery.registries.service",
       "field": "service",
       "type": "RegistryServiceConfig",
       "deprecated": true,
       "note": "Deprecated: Use 'DiscoveryServiceConfig' document instead.",
       "replacedBy": [
        "DiscoveryServiceConfig"
       ],
       "desc": "description: | Service registry is using an external service to push and pull information about cluster members."
      }
     ]
    }
   ]
  },
  {
   "path": ".cluster.etcd",
   "field": "etcd",
   "type": "*EtcdConfig",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | Etcd specific configuration options.",
   "children": [
    {
     "path": ".cluster.etcd.image",
     "field": "image",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The container image used to create the etcd service."
    },
    {
     "path": ".cluster.etcd.ca",
     "field": "ca",
     "type": "*x509.PEMEncodedCertificateAndKey",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `ca` is the root certificate authority of the PKI. It is composed of a base64 encoded `crt` and `key`. schema: type: object additionalProperties: false properties: crt: type: string key: type: string"
    },
    {
     "path": ".cluster.etcd.extraArgs",
     "field": "extraArgs",
     "type": "meta.Args",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Extra arguments to supply to etcd. Note that the following args are not allowed: meta.Args{ \"initial-cluster\": meta.NewArgValue(\"https://1.2.3.4:2380\", nil), \"advertise-client-urls\": meta.NewArgValue(\"https://1.2.3.4:2379\", n"
    },
    {
     "path": ".cluster.etcd.subnet",
     "field": "subnet",
     "type": "string",
     "deprecated": true,
     "note": "Deprecated: use EtcdAdvertistedSubnets",
     "replacedBy": [],
     "desc": ""
    },
    {
     "path": ".cluster.etcd.advertisedSubnets",
     "field": "advertisedSubnets",
     "type": "[]string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `advertisedSubnets` field configures the networks to pick etcd advertised IP from. IPs can be excluded from the list by using negative match with `!`, e.g `!10.0.0.0/8`. Negative subnet matches should be specified last to"
    },
    {
     "path": ".cluster.etcd.listenSubnets",
     "field": "listenSubnets",
     "type": "[]string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `listenSubnets` field configures the networks for the etcd to listen for peer and client connections. If `listenSubnets` is not set, but `advertisedSubnets` is set, `listenSubnets` defaults to `advertisedSubnets`. If neit"
    }
   ]
  },
  {
   "path": ".cluster.coreDNS",
   "field": "coreDNS",
   "type": "*CoreDNS",
   "deprecated": true,
   "note": "Deprecated: Use `KubeCoreDNSConfig` instead.",
   "replacedBy": [
    "KubeCoreDNSConfig"
   ],
   "desc": "",
   "children": [
    {
     "path": ".cluster.coreDNS.disabled",
     "field": "disabled",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Disable coredns deployment on cluster bootstrap."
    },
    {
     "path": ".cluster.coreDNS.image",
     "field": "image",
     "type": "string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | The `image` field is an override to the default coredns image."
    }
   ]
  },
  {
   "path": ".cluster.externalCloudProvider",
   "field": "externalCloudProvider",
   "type": "*ExternalCloudProviderConfig",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | External cloud provider configuration.",
   "children": [
    {
     "path": ".cluster.externalCloudProvider.enabled",
     "field": "enabled",
     "type": "*bool",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Enable external cloud provider. values:"
    },
    {
     "path": ".cluster.externalCloudProvider.manifests",
     "field": "manifests",
     "type": "[]string",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | A list of urls that point to additional manifests for an external cloud provider. These will get automatically deployed as part of the bootstrap. []string{ \"https://raw.githubusercontent.com/kubernetes/cloud-provider-aws/v1.2"
    }
   ]
  },
  {
   "path": ".cluster.extraManifests",
   "field": "extraManifests",
   "type": "[]string",
   "deprecated": true,
   "note": "Deprecated: Use `KubeExternalManifestConfig` instead.",
   "replacedBy": [
    "KubeExternalManifestConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.extraManifestHeaders",
   "field": "extraManifestHeaders",
   "type": "map[string]string",
   "deprecated": true,
   "note": "Deprecated: Use `KubeExternalManifestConfig` instead.",
   "replacedBy": [
    "KubeExternalManifestConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.inlineManifests",
   "field": "inlineManifests",
   "type": "ClusterInlineManifests",
   "deprecated": true,
   "note": "Deprecated: Use `KubeInlineManifestConfig` instead.",
   "replacedBy": [
    "KubeInlineManifestConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.adminKubeconfig",
   "field": "adminKubeconfig",
   "type": "*AdminKubeconfigConfig",
   "deprecated": false,
   "note": "",
   "replacedBy": [],
   "desc": "description: | Settings for admin kubeconfig generation. Certificate lifetime can be configured.",
   "children": [
    {
     "path": ".cluster.adminKubeconfig.certLifetime",
     "field": "certLifetime",
     "type": "time.Duration",
     "deprecated": false,
     "note": "",
     "replacedBy": [],
     "desc": "description: | Admin kubeconfig certificate lifetime (default is 1 year). Field format accepts any Go time.Duration format ('1h' for one hour, '10m' for ten minutes). schema: type: string pattern: ^[-+]?(((\\d+(\\.\\d*)?|\\d*(\\.\\d+)+)([nu\u00b5m]?s|"
    }
   ]
  },
  {
   "path": ".cluster.allowSchedulingOnMasters",
   "field": "allowSchedulingOnMasters",
   "type": "*bool",
   "deprecated": true,
   "note": "Deprecated: use `KubeNodeConfig` instead.",
   "replacedBy": [
    "KubeNodeConfig"
   ],
   "desc": ""
  },
  {
   "path": ".cluster.allowSchedulingOnControlPlanes",
   "field": "allowSchedulingOnControlPlanes",
   "type": "*bool",
   "deprecated": true,
   "note": "Deprecated: use `KubeNodeConfig` instead.",
   "replacedBy": [
    "KubeNodeConfig"
   ],
   "desc": ""
  }
 ]
};
