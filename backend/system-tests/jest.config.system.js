module.exports = {
  displayName: 'System Tests',
  testEnvironment: 'node',
  testMatch: ['**/system-tests/**/*.system.test.js'],
  collectCoverageFrom: [
    'routes/**/*.js',
    'middleware/**/*.js',
    '!node_modules/**'
  ],
  coverageThreshold: {
    global: {
      branches: 50,
      functions: 50,
      lines: 50,
      statements: 50
    }
  },
  testTimeout: 20000,
  forceExit: true,
  clearMocks: true,
  verbose: true
};
