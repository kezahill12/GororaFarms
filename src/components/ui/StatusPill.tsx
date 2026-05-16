import type { StatusVariant } from '@/types'
import clsx from 'clsx'

interface Props {
  status: StatusVariant
  label?: string
}

const CONFIG: Record<StatusVariant, { bg: string; text: string; display: string }> = {
  healthy:  { bg: 'bg-green-100',  text: 'text-green-800',  display: 'Healthy'   },
  sick:     { bg: 'bg-red-100',    text: 'text-red-800',    display: 'Sick'      },
  checkup:  { bg: 'bg-amber-100',  text: 'text-amber-800',  display: 'Check-up'  },
  done:     { bg: 'bg-green-100',  text: 'text-green-800',  display: 'Done'      },
  pending:  { bg: 'bg-amber-100',  text: 'text-amber-800',  display: 'Pending'   },
  critical: { bg: 'bg-red-100',    text: 'text-red-800',    display: 'Critical'  },
  active:   { bg: 'bg-red-100',    text: 'text-red-800',    display: 'Active'    },
  watch:    { bg: 'bg-amber-100',  text: 'text-amber-800',  display: 'Watch'     },
  resolved: { bg: 'bg-green-100',  text: 'text-green-800',  display: 'Resolved'  },
  contract: { bg: 'bg-green-100',  text: 'text-green-800',  display: 'Contract'  },
  idle:     { bg: 'bg-gray-100',   text: 'text-gray-600',   display: 'Idle'      },
  grazing:  { bg: 'bg-blue-100',   text: 'text-blue-800',   display: 'Grazing'   },
  growing:  { bg: 'bg-amber-100',  text: 'text-amber-800',  display: 'Growing'   },
  harvested:{ bg: 'bg-green-100',  text: 'text-green-800',  display: 'Harvested' },
  ok:       { bg: 'bg-green-100',  text: 'text-green-800',  display: 'OK'        },
  low:      { bg: 'bg-amber-100',  text: 'text-amber-800',  display: 'Low'       },
  'on-duty':{ bg: 'bg-green-100',  text: 'text-green-800',  display: 'On duty'   },
  leave:    { bg: 'bg-gray-100',   text: 'text-gray-600',   display: 'Leave'     },
  paid:     { bg: 'bg-green-100',  text: 'text-green-800',  display: 'Paid'      },
  high:     { bg: 'bg-red-100',    text: 'text-red-800',    display: 'High'      },
  medium:   { bg: 'bg-amber-100',  text: 'text-amber-800',  display: 'Medium'    },
}

export function StatusPill({ status, label }: Props) {
  const cfg = CONFIG[status] ?? CONFIG.idle
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap',
        cfg.bg,
        cfg.text,
      )}
    >
      {label ?? cfg.display}
    </span>
  )
}
