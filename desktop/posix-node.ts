export function nodeDiscovery(wsl = false) {
  const platform = wsl ? 'process.platform==="linux"&&' : '';
  const macPaths = wsl ? '' : `
if [ "$(uname -s)" = Darwin ]; then
  export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin:/Library/TeX/texbin"
fi
`;
  const macNode = wsl ? '' : ' /opt/homebrew/bin/node /usr/local/bin/node';
  return `${macPaths}supported_node() { "$1" -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(${platform}(a>22||a===22&&b>=22)?0:1)' >/dev/null 2>&1; }
if ! supported_node node; then
  for candidate in "$HOME"/.nvm/versions/node/*/bin/node "$HOME"/.local/share/fnm/node-versions/*/installation/bin/node${macNode}; do
    if supported_node "$candidate"; then export PATH="$(dirname "$candidate"):$PATH"; break; fi
  done
fi
`;
}
