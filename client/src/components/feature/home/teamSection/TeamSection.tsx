import type { ReactNode } from 'react'
import officeImage from '@/assets/images/sec3.webp'
import teamImage from '@/assets/images/teamImage.webp'

/** 2×2 checkerboard of text and photos on large screens; text only on small screens. */
export function TeamSection() {
  return (
    <section className="flex justify-center overflow-x-hidden bg-white pt-20">
      <div className="grid w-full grid-cols-1 px-1.5 lg:w-[95%] lg:grid-cols-2">
        <Photo src={officeImage} />
        <TextPanel title="Our Team" animation="fade-left">
          We are a group of persons who are capable of dealing with the actual need of the clients. The
          combination of the firm’s expertise, high standards of services, experience of specialized team
          members and the energy of individual staff reflects upon the firm’s outstanding performance.The firm
          emphasizes on the fact that it is extremely important to continually educate themselves in order to
          improve their knowledge and technical expertise.
          <br />
          The firm is devoted to integrity in their efforts, in their commitments to clients and their people
          and in their conduct.
        </TextPanel>
        <TextPanel title="Our Philosophy" animation="fade-right">
          We have experience of providing expert financial advice for both businesses and individuals. We make
          this belief a reality by putting clients first, leading with exceptional ideas, doing the right
          thing, and giving back. Our expertise bring experience in driving our internal audit approach,
          management services, and financial advice. The team ensures our services are best in class,
          combining substantiated research with the most effective technology tools available today.
        </TextPanel>
        <Photo src={teamImage} />
      </div>
    </section>
  )
}

function Photo({ src }: { src: string }) {
  return <img src={src} alt="" loading="lazy" className="hidden size-full object-cover lg:block" />
}

function TextPanel({
  title,
  animation,
  children,
}: {
  title: string
  animation: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center bg-panel pt-[25px] pl-[15px] tracking-[1px]">
      <h2 className="mb-2 text-center font-raleway text-[27px] leading-7 font-black">{title}</h2>
      <p
        data-aos={animation}
        className="mb-4 px-[5%] py-[2%] text-center font-roboto text-base leading-7 font-medium"
      >
        {children}
      </p>
    </div>
  )
}
