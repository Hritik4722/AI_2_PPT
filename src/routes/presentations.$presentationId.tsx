import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/presentations/$presentationId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/presentations/$presentationId"!</div>
}
