import type { IconType } from 'react-icons'

interface FeatureCardProps {
  icon: IconType
  title: string
  description: string
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <article className="m-1.5 flex w-[90%] flex-col items-center text-center sm:w-[350px] xl:h-[550px]">
      <div className="my-5 flex items-center justify-center">
        <Icon className="size-[70px] sm:size-20" aria-hidden />
      </div>
      <h3 className="mb-2 font-raleway text-[19px] leading-7 font-black sm:text-[23px]">{title}</h3>
      <p className="mb-4 font-roboto text-[15px] leading-[27px] font-medium sm:text-[17px]">{description}</p>
    </article>
  )
}
