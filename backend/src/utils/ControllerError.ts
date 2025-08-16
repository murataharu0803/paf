export class ControllerError extends Error {
  constructor(status: number, description?: string) {
    super(description)
    Object.setPrototypeOf(this, ControllerError.prototype)
    this.status = status
    this.description = description
  }

  status: number
  description: string | undefined
}
