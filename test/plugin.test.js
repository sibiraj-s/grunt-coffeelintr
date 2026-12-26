import grunt from 'grunt';
import { expect, beforeAll, it } from 'vitest';

import config from '../Gruntfile';

beforeAll(() => {
  config(grunt);
});

it('should register task correctly', () => {
  expect(grunt.task.exists('coffeelintr')).toBe(true);
});
