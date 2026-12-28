import { Link } from 'react-router'
import { cn } from '@/shared/lib/utils'
import type { Property } from '@/shared/model/useType'
import { Button, buttonVariants } from '@/shared/ui/button'
import { useRenameProperty } from '../api/useRenameProperty'
import { propertyTypes } from '../propertyTypes'
import { DeletePropertyDialog } from './DeletePropertyDialog'
import { NameDialog } from './NameDialog'

interface PropertyListItemProps {
  workspaceId: string
  typeId: string
  typeName: string
  property: Property
}

export function PropertyListItem({
  workspaceId,
  typeId,
  typeName,
  property,
}: PropertyListItemProps) {
  const renameProperty = useRenameProperty(workspaceId, typeId, property.id)
  const isChoice = property.propertyType === 'choice'
  const options = property.options.map((option) => option.name).join(', ')

  return (
    <li className="flex items-center gap-4 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{property.name}</p>
        <p className="truncate text-sm text-muted-foreground">
          {propertyTypes[property.propertyType].label}
          {isChoice && `: ${options || 'no options yet'}`}
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        {isChoice && (
          <Link
            to={`properties/${property.id}/options`}
            aria-label={`Options of ${property.name}`}
            className={cn(buttonVariants({ variant: 'outline' }))}
          >
            Options
          </Link>
        )}
        <NameDialog
          trigger={
            <Button variant="outline" aria-label={`Rename ${property.name}`}>
              Rename
            </Button>
          }
          title={`Rename ${property.name}`}
          submitLabel="Rename"
          name={property.name}
          onSubmit={renameProperty.mutateAsync}
        />
        <DeletePropertyDialog
          workspaceId={workspaceId}
          typeId={typeId}
          typeName={typeName}
          property={property}
        />
      </div>
    </li>
  )
}
