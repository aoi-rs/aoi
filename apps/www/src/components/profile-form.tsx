'use client'

import { Avatar } from '@base-ui/react/avatar'
import { observer } from 'mobx-react-lite'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import {
  ListView,
  ListViewContent,
  ListViewDescription,
  ListViewDetails,
  ListViewItem,
  ListViewTitle,
} from '@/app/(dashboard)/settings/_components/list-view'
import { Input } from '@/components/ui/input'
import { useStore } from '@/providers/store'
import { service } from '@/utils/client'

export const ProfileForm = observer(() => {
  const { user } = useStore()

  const form = useForm({
    defaultValues: {
      name: user?.name ?? '',
    },
  })

  async function handleSubmit({ name }: { name: string }) {
    const _name = name.trim()

    if (_name === user?.name) {
      return
    }

    if (!_name && !user?.name) {
      return
    }

    if (!_name) {
      toast.error('Your full name cannot be empty')
      return
    }

    user!.name = name

    toast.success('Profile details saved')

    const { error } = await service.PATCH('/v1/user', { body: { name } })

    if (error) {
      toast.error('Something went wrong while updating your profile')
      // setState(user as schemas['UserSchema'])
    }
  }

  async function submit() {
    const handler = form.handleSubmit(handleSubmit)
    await handler()
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)}>
      <ListView>
        <ListViewContent>
          <ListViewItem className="flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
            <ListViewDetails>
              <ListViewTitle>Picture</ListViewTitle>
              <ListViewDescription>Best viewed at 256x256</ListViewDescription>
            </ListViewDetails>

            <Avatar.Root className="group/avatar relative flex size-8 shrink-0 select-none rounded-md after:absolute after:inset-0 after:rounded-md after:border after:border-[oklch(0.2974_0.0048_270.79)] after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten">
              <Avatar.Image
                className="rounded-md"
                src="/preview-avatar.png"
                alt={user?.name ?? 'You'}
              />
            </Avatar.Root>
          </ListViewItem>

          <ListViewItem className="flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
            <ListViewDetails>
              <ListViewTitle>Full name</ListViewTitle>

              <ListViewDescription>
                The name tied to your profile
              </ListViewDescription>
            </ListViewDetails>

            <Input
              className="h-8 min-w-50 max-w-85 rounded-lg border-[oklch(0.2974_0.0048_270.79)] bg-transparent py-1.5 text-[.8125rem] text-white leading-[normal] placeholder:text-[oklch(0.4692_0.0036_271.21)] sm:w-min"
              placeholder="Your name"
              {...form.register('name', { onBlur: submit })}
            />
          </ListViewItem>
        </ListViewContent>
      </ListView>
    </form>
  )
})
