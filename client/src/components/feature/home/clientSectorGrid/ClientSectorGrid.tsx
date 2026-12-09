import { CLIENT_SECTORS } from '@/constants/content/clientSectors.constants'

export function ClientSectorGrid() {
  return (
    <section className="mb-10 w-full overflow-x-hidden bg-white pt-5 pb-[30px]">
      <h2 data-aos="fade-left" className="my-10 text-center font-raleway text-[30px] leading-7 font-black">
        Range Of Clients
      </h2>

      <div className="grid grid-cols-1 gap-y-4 px-1.5 lg:grid-cols-2">
        {CLIENT_SECTORS.map(({ icon: Icon, title, description }) => (
          <article key={title} className="flex flex-col items-center">
            <div className="w-4/5">
              <div className="flex flex-col items-center pt-1.5">
                <Icon
                  className="size-20 text-brand-blue transition-all duration-300 ease-out hover:size-[88px]"
                  aria-hidden
                />
                <h3 className="mt-2.5 mb-2 cursor-default text-center font-raleway text-[27px] leading-7 font-extrabold tracking-[1px]">
                  {title}
                </h3>
              </div>
              <p className="mb-4 p-[2%] text-center font-roboto text-base leading-7 font-medium tracking-[1px]">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
