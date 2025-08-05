import {pageContentSectionProductItems} from './pageContentSectionProductItems';
import {pageContentSectionVendorItems} from './pageContentSectionVendorItems';

export const pageContentData = {
  id: '',
  sections: [
    {
      type: 'icon-grid',
      items: pageContentSectionProductItems,
    },
    {
      type: 'icon-grid',
      items: pageContentSectionVendorItems,
    },
  ],
};
