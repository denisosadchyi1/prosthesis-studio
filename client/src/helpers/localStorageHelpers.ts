export const removeItemFromStorage = (key: string) => {
  return window.localStorage.removeItem(key);
};

export const setItemToStorage = (key: string, value: any) => {
  return window.localStorage.setItem(key, value);
};

export const getItemFromStorage = (key: string) => {
  const localStorageKey = localStorage.getItem(key);

  if (localStorageKey) {
    return localStorageKey;
  }

  const windowStorageKey = window.localStorage.getItem(key);

  if (windowStorageKey) {
    return windowStorageKey;
  }

  return "";
};

export const deleteItemsFromStorage = (keys: string[]) => {
  return keys.forEach((item) => {
    window.localStorage.removeItem(item);
  });
};
