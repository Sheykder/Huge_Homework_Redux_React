import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateOne, removeOne } from '../store/slices/contactsSlice'
import { Checkbox } from '../components/ui/checkbox'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { EditContactDialog } from './EditContactDialog'

export function ContactCard({ contact, isSelected, onToggleSelect }) {
  const dispatch = useDispatch()
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const handleDelete = () => {
    dispatch(removeOne(contact.id))
  }

  const handleEdit = (updatedContact) => {
    dispatch(
      updateOne({
        id: contact.id,
        changes: updatedContact,
      })
    )
    setIsEditDialogOpen(false)
  }

  return (
    <>
      <Card className="mb-2">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <Checkbox checked={isSelected} onCheckedChange={() => onToggleSelect(contact.id)} />
            <div>
              <p className="font-semibold">{contact.name}</p>
              <p className="text-sm text-gray-600">{contact.phone}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(true)}>
              Edit
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>

      <EditContactDialog
        contact={contact}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSave={handleEdit}
      />
    </>
  )
}
