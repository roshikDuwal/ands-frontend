export interface ContactFormValues {
  firstName: string
  lastName: string
  email: string
  phone: string
  subject: string
  message: string
}

/** Shape returned by the Express `/register` endpoint. */
export interface ContactResponse {
  status: number
}
