#!/usr/bin/env bash
# Keeps asking Oracle for an Always Free Ampere A1 VM until capacity frees up.
# Run in OCI Cloud Shell (console top bar → Developer tools → Cloud Shell), home region selected:
#   1. Cloud Shell gear menu → Upload: this file and your SSH *public* key (gk-oracle.pub).
#   2. bash oci-retry-a1.sh                  (defaults: 1 OCPU / 6 GB, retry every 60 s)
#      OCPUS=2 MEMORY_GB=12 bash oci-retry-a1.sh   (the full free allowance)
# Cloud Shell stops after 60 min without keyboard activity (24 h max) — keep the tab open; re-run if it stops.
# Stays inside Always Free: one A1 VM ≤ 2 OCPU / 12 GB, 50 GB boot volume, home region only.
set -uo pipefail

NAME="${NAME:-gk-tours-and-travels}"
OCPUS="${OCPUS:-1}"
MEMORY_GB="${MEMORY_GB:-6}"
INTERVAL="${INTERVAL:-60}"
PUBKEY="${PUBKEY:-$HOME/gk-oracle.pub}"
C="${COMPARTMENT_ID:-${OCI_TENANCY:-}}"

die() { echo "✗ $*" >&2; exit 1; }
[ -n "$C" ] || die "Compartment not found. Run: COMPARTMENT_ID=<tenancy OCID> bash $0"
[ -s "$PUBKEY" ] || die "SSH public key not found at $PUBKEY (upload gk-oracle.pub first)."
(( OCPUS <= 2 && MEMORY_GB <= 12 )) || die "Above the Always Free A1 allowance (2 OCPU / 12 GB)."

existing=$(oci compute instance list --compartment-id "$C" --display-name "$NAME" \
  --query 'length(data[?"lifecycle-state"!=`TERMINATED`])' --raw-output 2>/dev/null)
[ "${existing:-0}" = "0" ] || die "An instance named $NAME already exists — not creating another."

AD=$(oci iam availability-domain list --compartment-id "$C" --query 'data[0].name' --raw-output) || die "Could not read availability domain."
SUBNET="${SUBNET_ID:-$(oci network subnet list --compartment-id "$C" \
  --query 'data[?"prohibit-public-ip-on-vnic"==`false`] | [0].id' --raw-output)}"
[ -n "$SUBNET" ] && [ "$SUBNET" != "null" ] || die "No public subnet. Create one: Networking → Virtual cloud networks → Start VCN Wizard → 'Create VCN with Internet Connectivity'."
IMAGE=$(oci compute image list --compartment-id "$C" --operating-system "Canonical Ubuntu" \
  --operating-system-version "24.04" --shape VM.Standard.A1.Flex \
  --sort-by TIMECREATED --sort-order DESC --query 'data[0].id' --raw-output) || die "Could not find the Ubuntu 24.04 image."

echo "AD: $AD | shape: A1.Flex ${OCPUS} OCPU / ${MEMORY_GB} GB | retry every ${INTERVAL}s"
n=0
while true; do
  n=$((n + 1))
  out=$(oci compute instance launch --availability-domain "$AD" --compartment-id "$C" \
    --display-name "$NAME" --shape VM.Standard.A1.Flex \
    --shape-config "{\"ocpus\": $OCPUS, \"memoryInGBs\": $MEMORY_GB}" \
    --image-id "$IMAGE" --subnet-id "$SUBNET" --assign-public-ip true \
    --boot-volume-size-in-gbs 50 --ssh-authorized-keys-file "$PUBKEY" 2>&1)
  if [ $? -eq 0 ]; then
    echo "✓ Created on attempt $n. Console → Compute → Instances → $NAME shows the public IP once it is Running."
    exit 0
  fi
  if grep -qiE "out of (host )?capacity" <<<"$out"; then
    wait=$INTERVAL
  elif grep -qiE "TooManyRequests|429" <<<"$out"; then
    wait=$((INTERVAL * 5))
  else
    echo "$out"
    die "Stopped: this is not a capacity error (see above)."
  fi
  echo "$(date -u '+%H:%M:%S') UTC  attempt $n: no capacity — retrying in ${wait}s"
  sleep "$wait"
done
