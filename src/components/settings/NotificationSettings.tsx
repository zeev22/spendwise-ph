import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../ui/Card.tsx'
import { Button } from '../ui/Button.tsx'
import type { NotificationSetting } from '../../lib/database.types'

interface NotificationSettingsCardProps {
  settings: NotificationSetting | null
  onUpdate: (updates: Partial<NotificationSetting>) => Promise<NotificationSetting>
  onRequestPermission: () => Promise<NotificationPermission>
  onSubscribe: () => Promise<void>
}

export function NotificationSettingsCard({ settings, onUpdate, onRequestPermission, onSubscribe }: NotificationSettingsCardProps) {
  const [saving, setSaving] = useState(false)

  if (!settings) return null

  const handleToggle = async (key: keyof NotificationSetting, value: unknown) => {
    setSaving(true)
    try {
      await onUpdate({ [key]: value } as Partial<NotificationSetting>)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <h3 className="text-sm font-semibold text-sw-text mb-4">Notifications</h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-sw-text">Enable Notifications</p>
            <p className="text-xs text-sw-muted">Get reminded to log your expenses</p>
          </div>
          <button
            onClick={() => handleToggle('enabled', !settings.enabled)}
            className={`relative w-11 h-6 rounded-full transition-colors ${settings.enabled ? 'bg-sw-accent' : 'bg-sw-border'}`}
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.enabled ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-sw-text">Email Notifications</p>
            <p className="text-xs text-sw-muted">Receive email reminders</p>
          </div>
          <button
            onClick={() => handleToggle('email_enabled', !settings.email_enabled)}
            className={`relative w-11 h-6 rounded-full transition-colors ${settings.email_enabled ? 'bg-sw-accent' : 'bg-sw-border'}`}
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.email_enabled ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-sw-text">Push Notifications</p>
            <p className="text-xs text-sw-muted">Browser push notifications</p>
          </div>
          <button
            onClick={() => handleToggle('push_enabled', !settings.push_enabled)}
            className={`relative w-11 h-6 rounded-full transition-colors ${settings.push_enabled ? 'bg-sw-accent' : 'bg-sw-border'}`}
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.push_enabled ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-sw-text">Vacation Mode</p>
            <p className="text-xs text-sw-muted">Pause all notifications</p>
          </div>
          <button
            onClick={() => handleToggle('vacation_mode', !settings.vacation_mode)}
            className={`relative w-11 h-6 rounded-full transition-colors ${settings.vacation_mode ? 'bg-sw-accent' : 'bg-sw-border'}`}
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.vacation_mode ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="pt-2 border-t border-sw-border">
          <Button variant="secondary" size="sm" onClick={onRequestPermission} disabled={saving}>
            Request Browser Permission
          </Button>
        </div>
      </div>
    </Card>
  )
}
