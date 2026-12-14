import type { ReactNode } from 'react'
import { Link, type LinkProps } from '@tanstack/react-router'
import { buttonStyles } from '@/components/common/button'
import { SectionHeading, typography } from '@/components/common/typography'
import { ComplianceCheckButton } from '@/components/shared/complianceCheckButton'
import { CALL_US, COMPLIANCE_CHECK } from '@/constants/content/cta.constants'

interface NextStepProps {
  /** Wrap one phrase in <em> for the serif-italic accent */
  title: ReactNode
  description?: ReactNode
  /**
   * Send the visitor to another page instead, e.g. About → Services.
   * Leave out to show the site's main action: the free compliance check.
   */
  link?: { to: LinkProps['to']; label: string }
}

/**
 * Closing band so no page is a dead end. By default it offers the free compliance check
 * on WhatsApp, with a phone call as the second choice.
 */
export function NextStep({ title, description, link }: NextStepProps) {
  return (
    <section className="border-t border-line bg-panel section-y">
      <div className="page-container flex reveal flex-col items-center">
        <SectionHeading 
        // eyebrow="Next step" 
        title={title} lead={description} />

        {link ? (
          <Link to={link.to} className={`${buttonStyles('primary')} mt-10 w-full sm:w-auto`}>
            {link.label}
          </Link>
        ) : (
          <>
            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ComplianceCheckButton />
              <a href={CALL_US.href} className={buttonStyles('secondary')}>
                {CALL_US.label}
              </a>
            </div>
            <p className={`mt-4 max-w-md text-center ${typography.small} text-muted`}>
              {COMPLIANCE_CHECK.hint}
            </p>
          </>
        )}
      </div>
    </section>
  )
}
