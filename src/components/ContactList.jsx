import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeMany, contactsSelectors } from '../store/slices/contactsSlice'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { ContactCard } from './ContactCard'

export function ContactList() {
  const dispatch = useDispatch()
  const contacts = useSelector(contactsSelectors.selectAll)
  const [selectedIds, setSelectedIds] = useState([])

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleDeleteSelected = () => {
    if (selectedIds.length > 0) {
      dispatch(removeMany(selectedIds))
      setSelectedIds([])
    }
  }

  const handleSelectAll = () => {
    if (selectedIds.length === contacts.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(contacts.map((c) => c.id))
    }
  }

  return (
    <div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Contacts ({contacts.length})</CardTitle>
          {selectedIds.length > 0 && (
            <div className="flex gap-2">
              <span className="text-sm text-gray-600">{selectedIds.length} selected</span>
              <Button variant="destructive" onClick={handleDeleteSelected}>
                Delete Selected
              </Button>
            </div>
          )}
        </CardHeader>
        <CardContent className="space-y-2">
          {contacts.length > 0 && (
            <div className="mb-4">
              <Button variant="outline" onClick={handleSelectAll}>
                {selectedIds.length === contacts.length ? 'Deselect All' : 'Select All'}
              </Button>
            </div>
          )}
          {contacts.length === 0 ? (
            <p className="py-8 text-center text-gray-500">No contacts yet. Add your first contact!</p>
          ) : (
            contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                isSelected={selectedIds.includes(contact.id)}
                onToggleSelect={handleToggleSelect}
              />
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
