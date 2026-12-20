// Private IndexedDB shelf for the user's own reference photos. Nothing is uploaded.
window.localPhotoShelf = (() => {
  const dbName = 'stonecraft-reference-photos-v1';
  let opening;
  function db() {
    if (opening) return opening;
    opening = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('This browser does not support the local photo shelf.'));
      const request = indexedDB.open(dbName, 1);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains('photos')) database.createObjectStore('photos', {keyPath:'id'});
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not open the local photo shelf.'));
    });
    return opening;
  }
  async function all() {
    const database = await db();
    return new Promise((resolve, reject) => {
      const request = database.transaction('photos', 'readonly').objectStore('photos').getAll();
      request.onsuccess = () => resolve(request.result.sort((a,b) => (b.savedAt||0) - (a.savedAt||0)));
      request.onerror = () => reject(request.error);
    });
  }
  async function add(photo) {
    const database = await db();
    return new Promise((resolve, reject) => {
      const request = database.transaction('photos', 'readwrite').objectStore('photos').add(photo);
      request.onsuccess = () => resolve(photo.id);
      request.onerror = () => reject(request.error || new Error('Could not save this photo.'));
    });
  }
  async function get(id) {
    const database = await db();
    return new Promise((resolve, reject) => {
      const request = database.transaction('photos', 'readonly').objectStore('photos').get(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function remove(id) {
    const database = await db();
    return new Promise((resolve, reject) => {
      const request = database.transaction('photos', 'readwrite').objectStore('photos').delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
  return {all, add, get, remove};
})();
