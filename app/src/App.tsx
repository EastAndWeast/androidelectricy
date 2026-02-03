import { useState, useEffect } from 'react'
import { Device } from '@capacitor/device'
import type { BatteryInfo, DeviceInfo } from '@capacitor/device'
import { InfoCard } from './components/InfoCard'

function App() {
  const [battery, setBattery] = useState<BatteryInfo | null>(null)
  const [info, setInfo] = useState<DeviceInfo | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchInfo = async () => {
    console.log('Fetching info...');
    try {
      // Create a timeout promise
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 2000));

      const infoPromise = Device.getInfo();
      const batteryPromise = Device.getBatteryInfo();

      // key: use Promise.race to timeout if natives hang
      const infoData = await Promise.race([infoPromise, timeout]) as DeviceInfo;
      console.log('Info data:', infoData);
      setInfo(infoData);

      const batteryData = await Promise.race([batteryPromise, timeout]) as BatteryInfo;
      console.log('Battery data:', batteryData);
      setBattery(batteryData);
    } catch (e) {
      console.error('Error fetching device info', e);
      // Fallback for web if it fails
      setInfo({ model: 'Simulated Web Device', platform: 'web', operatingSystem: 'windows', osVersion: '11', manufacturer: 'Unknown', isVirtual: true, webViewVersion: '1.0' } as any);
      setBattery({ batteryLevel: 0.85, isCharging: true });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    console.log('App mounted');
    fetchInfo()

    // Poll battery status every 3 seconds
    const interval = setInterval(async () => {
      try {
        const batteryData = await Device.getBatteryInfo().catch(() => null);
        if (batteryData) setBattery(batteryData)
      } catch (e) {
        console.error('Error polling battery', e)
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return <div style={{ padding: '20px', color: 'white' }}>Loading hardware info... (Check Console)</div>
  }

  const isCharging = battery?.isCharging
  const batteryLevel = battery?.batteryLevel ? Math.round(battery.batteryLevel * 100) : 0

  // Format memory if available (Note: Web API doesn't standardly expose RAM size accurately, Native does via Device plugin if implemented or we can just show Platform info)
  // Capacitor Device plugin returns basic info. For more detailed hardware stats we might need custom plugins, but Device is a good start.

  return (
    <div>
      <header style={{ marginBottom: '24px' }}>
        <h1 className="text-3xl">System Status</h1>
        <p className="text-sm">Real-time hardware monitoring</p>
      </header>

      <div className="bento-grid">
        {/* Battery Section */}
        <InfoCard
          title="Battery Level"
          value={`${batteryLevel}%`}
          colSpan={2}
          icon={isCharging ? '⚡' : '🔋'}
          subtext={isCharging ? 'Charging' : 'Discharging'}
        />

        {/* Device Info */}
        <InfoCard
          title="Model"
          value={info?.model || 'Unknown'}
        />
        <InfoCard
          title="Platform"
          value={info?.platform || 'Unknown'}
        />

        <InfoCard
          title="Manufacturer"
          value={info?.manufacturer || 'Unknown'}
        />
        <InfoCard
          title="OS Version"
          value={info?.osVersion || 'Unknown'}
        />

        <InfoCard
          title="Is Virtual?"
          value={info?.isVirtual ? 'Yes' : 'No'}
        />

        <InfoCard
          title="Mem Used"
          value={(info as any).memUsed ? `${Math.round((info as any).memUsed / 1024 / 1024)} MB` : 'N/A'}
          subtext="App Memory Usage"
        />
      </div>

      <div className="card-glass" style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '10px' }}>Debug Info</h3>
        <pre className="text-sm" style={{ overflowX: 'auto' }}>
          {JSON.stringify({ battery, info }, null, 2)}
        </pre>
      </div>
    </div>
  )
}

export default App
