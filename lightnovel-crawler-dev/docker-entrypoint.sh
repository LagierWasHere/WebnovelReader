#!/bin/sh
set -eu

mkdir -p /data/output
chown lncrawl:lncrawl /data /data/output

exec gosu lncrawl python -m lncrawl "$@"
