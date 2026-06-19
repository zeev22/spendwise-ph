import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Input } from '../ui/Input.tsx'
import { Button } from '../ui/Button.tsx'
import type { Profile } from '../../lib/database.types'

interface ProfileCardProps {
  profile: Profile | null
  onUpdate: (updates: Record<string, unknown>) => Promise<void>
}

export function ProfileCard({ profile, onUpdate }: ProfileCardProps) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile?.full_name || '')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      await onUpdate({ full_name: name.trim() })
      setEditing(false)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-sw-text">Profile</h3>
        {!editing && (
          <Button variant="ghost" size="sm" onClick={() => { setName(profile?.full_name || ''); setEditing(true) }}>
            Edit
          </Button>
        )}
      </div>

      {editing ? (
        <div className="space-y-3">
          <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} placeholder="Juan dela Cruz" />
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => setEditing(false)}>Cancel</Button>
            <Button size="sm" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sw-accent to-sw-accent-gradient-end flex items-center justify-center text-white text-sm font-bold">
              {profile?.full_name ? profile.full_name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'U'}
            </div>
            <div>
              <p className="text-sm font-semibold text-sw-text">{profile?.full_name || 'User'}</p>
              <p className="text-xs text-sw-muted">{profile?.currency || 'PHP'} · {profile?.timezone || 'Asia/Manila'}</p>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}
