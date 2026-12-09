import { describe, expect, it, vi } from 'vitest'
import type { ContactFormValues } from '@/model/contact/contact.model'
import { sendContactMessage } from '@/services/contact/contact.service'

const values: ContactFormValues = {
  firstName: 'Ram',
  lastName: 'Shrestha',
  email: 'ram@example.com',
  phone: '9840090620',
  subject: 'Audit',
  message: 'Hello',
}

const mockFetch = (status: number, body: unknown) => {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('sendContactMessage', () => {
  it('POSTs the form as JSON to /register', async () => {
    const fetchMock = mockFetch(201, { status: 201 })

    await sendContactMessage(values)

    expect(fetchMock).toHaveBeenCalledWith('/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    })
  })

  it('fails when the API reports status 401 in the body', async () => {
    mockFetch(201, { status: 401 })
    await expect(sendContactMessage(values)).rejects.toThrow('could not be sent')
  })

  it('fails on an HTTP error', async () => {
    mockFetch(502, {})
    await expect(sendContactMessage(values)).rejects.toThrow('failed')
  })
})
