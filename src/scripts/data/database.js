import { openDB } from 'idb';

const DATABASE_NAME = 'story-app';
const DATABASE_VERSION = 1;
const OBJECT_STORE_NAME = 'bookmarks';

const dbPromise = openDB(DATABASE_NAME, DATABASE_VERSION, {
  upgrade: (database) => {
    database.createObjectStore(OBJECT_STORE_NAME, {
      keyPath: 'id',
    });
  },
});

const DB = {
  async addBookmark(story) {
    if (!Object.hasOwn(story, 'id')) {
      throw new Error('`id` is required to save.');
    }
    return (await dbPromise).put(OBJECT_STORE_NAME, story);
  },
  
  async getAllBookmarks() {
    return (await dbPromise).getAll(OBJECT_STORE_NAME);
  },
  
  async removeBookmark(id) {
    return (await dbPromise).delete(OBJECT_STORE_NAME, id);
  },
};

export default DB;
