import { extensions } from '@wix/astro/builders';

export default extensions.dashboardMenuPlugin({
  id: '9cd1c8d2-1793-4903-9c91-92c55b0d9f3b',
  title: 'testPlugin',
  extends: 'f3ad314d-0704-48e5-86b5-81acaf43e036',
  iconKey: 'Sparkles',
  action: {
    openModal: {
      componentId: '74183cc5-5852-4682-b915-57262fa6924b',
    }
  },
});