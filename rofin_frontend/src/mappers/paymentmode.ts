import { PaymentMode, PaymentModeResponse } from '@/types'

const paymentModeFromResponse = ({
  id,
  name,
}: PaymentModeResponse): PaymentMode => ({
  label: name,
  value: `${id}`,
})

export { paymentModeFromResponse }
