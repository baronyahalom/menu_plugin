import { app } from '@wix/astro/builders';
import myPage from './extensions/dashboard/pages/my-page/my-page.extension.ts';

import testPlugin from './extensions/dashboard/menu-plugins/test-plugin/test-plugin.extension.ts';

export default app()
  .use(myPage).use(testPlugin);
