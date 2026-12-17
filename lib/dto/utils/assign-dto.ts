export function assignDto<T extends object>(cls: new () => T, plain: object): T {
  const dto = new cls() as Record<string, unknown>;
  for (const [key, value] of Object.entries(plain)) {
    const type: Function | undefined = Reflect.getMetadata(
      'design:type',
      cls.prototype,
      key,
    );
    if (type === Date && value != null && !(value instanceof Date)) {
      dto[key] = new Date(value as string);
      continue;
    }
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      type &&
      type !== Object &&
      type !== Array &&
      type !== Number &&
      type !== String &&
      type !== Boolean
    ) {
      dto[key] = assignDto(type as new () => object, value);
      continue;
    }
    dto[key] = value;
  }
  return dto as T;
}
