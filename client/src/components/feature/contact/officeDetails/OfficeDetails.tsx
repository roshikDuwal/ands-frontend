import type { ReactNode } from 'react'
import { appConfig } from '@/config/app.config'

const { contact } = appConfig

export function OfficeDetails() {
  return (
    <>
      <h2 data-aos="zoom-in" className="mb-2 text-[28px] font-medium">
        Our Office Address
      </h2>
      <Detail title="Head Office">{contact.address}</Detail>
      <Detail title="Phone:">
        {contact.phones.map((phone) => (
          <span key={phone} className="block">
            <a href={`tel:${phone}`} className="hover:underline">
              {phone}
            </a>
          </span>
        ))}
      </Detail>
      <Detail title="Email:">
        <a href={`mailto:${contact.email}`} className="hover:underline">
          {contact.email}
        </a>
      </Detail>
    </>
  )
}

function Detail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="m-2.5 text-center">
      <h3 className="mb-2 text-2xl leading-6 font-bold">{title}</h3>
      <p className="mb-4 text-[15px] leading-6 font-medium">{children}</p>
    </div>
  )
}
