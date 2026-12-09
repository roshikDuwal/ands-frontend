import { CONTACT_API } from '@/constants/api/contact.constants'
import type { ContactFormValues, ContactResponse } from '@/model/contact/contact.model'
import { ApiError, postJson } from '@/services/core/apiClient'

export async function sendContactMessage(values: ContactFormValues): Promise<void> {
  const data = await postJson<ContactResponse>(CONTACT_API.sendMessage, values)

  // The API reports failures in the body rather than the HTTP status
  if (!data || data.status === 401) {
    throw new ApiError('The message could not be sent', data?.status ?? 500)
  }
}
