import { Link } from 'react-router'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { useTypes } from '@/shared/model/useTypes'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'

export function WorkspacePage() {
  const { id, name, role } = useCurrentWorkspace()
  const { data, isError, refetch } = useTypes(id)

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold wrap-anywhere">{name}</h1>
      {!data && <LoadStatus failed={isError} onRetry={() => void refetch()} />}
      {data?.types.length === 0 && (
        <p className="text-muted-foreground">
          This workspace has no types yet.{' '}
          {role === 'modeller' ? (
            <Link to="settings/types" className="text-foreground underline underline-offset-4">
              Define the first one
            </Link>
          ) : (
            'A modeller can define them.'
          )}
        </p>
      )}
      {data && data.types.length > 0 && (
        <section aria-labelledby="types" className="flex flex-col gap-2">
          <h2 id="types" className="text-lg font-semibold">
            Types
          </h2>
          <ul className="list-inside list-disc">
            {data.types.map((type) => (
              <li key={type.id} className="wrap-anywhere">
                <Link to={`types/${type.id}`} className="underline underline-offset-4">
                  {type.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
