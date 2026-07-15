const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

// 1. Establish directory boundaries
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

// 2. Define custom monorepo watch paths
const config = {
  watchFolders: [workspaceRoot],
  resolver: {
    nodeModulesPaths: [
      path.resolve(projectRoot, 'node_modules'),
      path.resolve(workspaceRoot, 'node_modules'),
    ],
  },
};

// 3. Gracefully merge your custom paths over default settings
module.exports = mergeConfig(getDefaultConfig(__dirname), config);