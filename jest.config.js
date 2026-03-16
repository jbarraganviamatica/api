/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: './src',
  testMatch: ['**/__tests__/**/*.test.ts'],
  moduleNameMapper: {
    '^@viamatica/(.*)$': '<rootDir>/../__mocks__/@viamatica/$1'
  },
  transform: {
    '^.+\\.ts$': ['ts-jest', { diagnostics: false }]
  },
  coverageDirectory: '../coverage',
  collectCoverageFrom: [
    'middlewares/**/*.ts',
    'modules/**/*.ts',
    'helpers/**/*.ts',
    '!**/*.d.ts'
  ]
};
