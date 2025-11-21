/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as os from 'node:os';
import { resolvePath } from './resolvePath.js';

vi.mock('node:os', () => ({
  homedir: vi.fn(),
}));

describe('resolvePath', () => {
  beforeEach(() => {
    vi.mocked(os.homedir).mockReturnValue('/home/user');
  });

  it.each([
    ['', ''],
    ['/foo/bar', '/foo/bar'],
    ['~/foo', '/home/user/foo'],
    ['~', '/home/user'],
    ['%userprofile%/foo', '/home/user/foo'],
    ['%USERPROFILE%/foo', '/home/user/foo'],
  ])('resolvePath(%s) should return %s', (input, expected) => {
    expect(resolvePath(input)).toBe(expected);
  });

  it('should handle path normalization', () => {
    expect(resolvePath('/foo//bar/../baz')).toBe('/foo/baz');
  });
});
