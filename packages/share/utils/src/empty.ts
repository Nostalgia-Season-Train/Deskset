/* ==== 是否为空（null 或 undefined） ==== */
export function isEmpty(value: unknown): value is null | undefined {
  return value === null || value === undefined
}


/* ==== 是否为 null ==== */
export function isNull(value: unknown): value is null {
  return value === null
}


/* ==== 是否为 undefined ==== */
export function isUndefined(value: unknown): value is undefined {
  return value === undefined
}
