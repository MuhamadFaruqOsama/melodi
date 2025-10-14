export interface BaseResponse<T = unknown> {
  message: string
  data: T
}
