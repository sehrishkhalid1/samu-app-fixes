import {PageContent} from '../types';
import {Collection} from '../../api/getAllCollectionsAPI/types';

export interface CategoryState {
  pageContent: PageContent;
  collections: Collection[];
  isLoading: boolean;
  error: Error | null;
}

export const categoryInitialState: CategoryState = {
  pageContent: {
    id: '',
    sections: [
      {
        type: 'icon-grid',
        items: [
          {
            image: '',
            title: '',
            link: '',
            content: {type: 'product', id: ''},
          },
        ],
      },
    ],
  },
  collections: [],
  isLoading: false,
  error: null,
};
