import { buttonStyles, type ButtonVariant } from '@/components/common/button'
import { COMPLIANCE_CHECK } from '@/constants/content/cta.constants'
import { WhatsAppIcon } from '@/icons'
import { cn } from '@/utils/string/cn'

interface ComplianceCheckButtonProps {
  variant?: ButtonVariant
  /** Use the short label, for the header and other tight spaces */
  short?: boolean
  className?: string
}

/** The site's main action: opens WhatsApp with the compliance check request already typed in. */
export function ComplianceCheckButton({ variant = 'primary', short, className }: ComplianceCheckButtonProps) {
  return (
    <a
      href={COMPLIANCE_CHECK.href}
      target="_blank"
      rel="noreferrer"
      className={cn(buttonStyles(variant), className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" aria-hidden />
      {short ? COMPLIANCE_CHECK.shortLabel : COMPLIANCE_CHECK.label}
      <span className="sr-only">(opens WhatsApp)</span>
    </a>
  )
}
