import * as Dialog from '@radix-ui/react-dialog'

import { ArrowRight, X } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs) => twMerge(clsx(inputs))
export const media = (path) =>
  window.estateMedia?.[path] ?? import.meta.env.BASE_URL + path.slice(1)
export const asset = (name) => media('/images/' + name + '.webp')
export function Action({ children, className, ref, ...props }) {
  return (
    <button ref={ref} className={cn('action', className)} {...props}>
      {children}
      <ArrowRight size={21} />
    </button>
  )
}
export function Sheet({ title, children, close, className }) {
  return (
    <Dialog.Root open onOpenChange={(value) => !value && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay">
          <Dialog.Content
            className={cn('panel', className)}
            aria-describedby={undefined}
          >
            <div className="panelhead">
              <Dialog.Title>{title}</Dialog.Title>
              <Dialog.Close aria-label="关闭" className="icon">
                <X />
              </Dialog.Close>
            </div>
            {children}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
