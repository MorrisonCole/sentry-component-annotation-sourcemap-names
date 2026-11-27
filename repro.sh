#!/usr/bin/env bash
set -eu
for bundler in webpack turbopack; do
  for annotate in 0 1; do
    echo "== next build --$bundler, reactComponentAnnotation $([ "$annotate" = 1 ] && echo on || echo off)"
    rm -rf .next
    ANNOTATE=$annotate node_modules/.bin/next build "--$bundler" > /dev/null
    node check-names.mjs
  done
done
