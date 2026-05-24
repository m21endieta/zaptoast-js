interface StorageWriteFunctionArgs<T> {
  readonly key: string;
  readonly value: T;
}

interface StorageWriteFunction<T> {
  (args: StorageWriteFunctionArgs<T>): void;
}

interface StorageListFunction<T> {
  (): T[];
}

interface StorageRemoveFunction {
  (key: string): void;
}

interface StorageFunction<T> {
  readonly write: StorageWriteFunction<T>;
  readonly list: StorageListFunction<T>;
  readonly remove: StorageRemoveFunction;
}

export type {
  StorageFunction,
  StorageWriteFunction,
  StorageListFunction,
  StorageRemoveFunction,
};
