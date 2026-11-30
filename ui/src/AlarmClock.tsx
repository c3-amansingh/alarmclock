import { useEffect, useState } from 'react'
import { c3Read, c3Write, type FetchResult } from './lib/c3'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
interface Alarm { id: string; label: string; time: string; enabled: boolean }
export default function AlarmClock() {
  const [alarms, setAlarms] = useState<Alarm[]>([])
  const [label, setLabel] = useState('')
  const [time, setTime] = useState('07:00')
  const [now, setNow] = useState(new Date())
  const load = () =>
    c3Read<FetchResult<Alarm>>('Alarm', 'fetch', { order: 'ascending(time)' }).then((r) => setAlarms(r.objs))
  useEffect(() => { load() }, [])
  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(tick)
  }, [])
  const addAlarm = async () => {
    if (!label) return
    await c3Write('Alarm', 'upsert', { id: crypto.randomUUID(), label, time, enabled: true })
    setLabel('')
    load()
  }
  const toggle = (a: Alarm) => c3Write('Alarm', 'upsert', { id: a.id, enabled: !a.enabled }).then(load)
  const remove = (a: Alarm) => c3Write('Alarm', 'remove', { id: a.id }).then(load)
  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Alarm Clock</h1>
      <p className="tabular-nums text-muted-foreground">{now.toLocaleTimeString()}</p>
      <Card className="flex gap-2 p-4">
        <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label" />
        <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-28" />
        <Button onClick={addAlarm}>Add</Button>
      </Card>
      <ul className="space-y-2">
        {alarms.map((a) => (
          <li key={a.id}>
            <Card className="flex items-center justify-between p-4">
              <div>
                <div className="font-medium">{a.label}</div>
                <div className="tabular-nums text-muted-foreground">{a.time}</div>
              </div>
              <div className="flex items-center gap-3">
                <Switch checked={a.enabled} onCheckedChange={() => toggle(a)} />
                <Button variant="ghost" onClick={() => remove(a)}>Delete</Button>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </main>
  )
}
