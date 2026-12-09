/**
 * Typography for long-form service content. Children are plain HTML (p, h3, ul, li, h4),
 * styled from here so the pages stay free of repeated class names.
 */
export const serviceArticleStyles = {
  section: 'mt-[50px] w-full tracking-[1px]',
  container: [
    'mx-auto w-4/5 text-center',
    '[&_p]:mb-4 [&_p]:font-roboto [&_p]:text-[15px] [&_p]:leading-[26px] [&_p]:font-medium',
    '[&_h3]:mb-2.5 [&_h3]:font-raleway [&_h3]:text-xl [&_h3]:leading-7 [&_h3]:font-semibold',
    '[&_h4]:my-2.5 [&_h4]:font-raleway [&_h4]:text-lg [&_h4]:leading-7 [&_h4]:font-semibold',
    // Lists are centred as a block but read left-aligned
    '[&_ul]:mx-auto [&_ul]:mb-4 [&_ul]:w-fit [&_ul]:max-w-full [&_ul]:list-disc [&_ul]:pl-8 [&_ul]:text-left',
    '[&_ul]:font-roboto [&_ul]:text-[15px] [&_ul]:leading-[26px] [&_ul]:font-medium',
    // Nested lists follow their parent item instead of re-centring themselves
    '[&_ul_ul]:mx-0 [&_ul_ul]:mb-2 [&_ul_ul]:w-auto [&_ul_ul]:pl-6 [&_ul_ul]:list-[circle]',
  ].join(' '),
  title: 'mb-2 font-raleway text-[30px] leading-7 font-black',
} as const
