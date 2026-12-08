import { existsSync } from 'node:fs';
import { join } from 'node:path';

export default async function teardown() {
  if (existsSync(join(__dirname, 'teardown-fails')))
    throw new Error('global teardown fails on purpose');
}
