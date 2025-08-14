// This file is used to silence source-map warnings
const originalConsoleWarn = console.warn;

console.warn = function(message) {
  if (message.includes('Failed to parse source map')) {
    return;
  }
  originalConsoleWarn.apply(console, arguments);
};
