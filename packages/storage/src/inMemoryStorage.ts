import type {
  StorageFunction,
  StorageListFunction,
  StorageRemoveFunction,
  StorageWriteFunction,
} from "./storageClient";

const inMemoryStorage = <T>(): StorageFunction<T> => {
  const storage: Record<string, T> = {};

  const write: StorageWriteFunction<T> = ({ key, value }) =>
    (storage[key] = value);

  const list: StorageListFunction<T> = () => Object.values(storage);

  const remove: StorageRemoveFunction = (key: string) => delete storage[key];

  return {
    write,
    list,
    remove,
  };
};

export { inMemoryStorage };
