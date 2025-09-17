const { shareAll, withModuleFederation } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederation({
  name: 'userApp',
  filename: 'remoteEntry.js',
  exposes: {
    './UserList': './src/app/user-list/user-list.component.ts',
  },
  shared: shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
});
