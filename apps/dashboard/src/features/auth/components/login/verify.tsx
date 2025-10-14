import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@wiyora/ui/components/base/empty'
import { Spinner } from '@wiyora/ui/components/base/spinner'

// interface LoginVerifyProps {
//   token: string
// }

export function LoginVerify() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner />
        </EmptyMedia>
        <EmptyTitle>Loading...</EmptyTitle>
        <EmptyDescription>Please wait while we verify your account.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}
