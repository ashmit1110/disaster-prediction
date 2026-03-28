import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Calendar, TrendingUp, Users, AlertCircle } from 'lucide-react';

const rainfallData = [
  { month: 'Jan', current: 12, avg: 15 },
  { month: 'Feb', current: 8, avg: 12 },
  { month: 'Mar', current: 15, avg: 20 },
  { month: 'Apr', current: 25, avg: 35 },
  { month: 'May', current: 60, avg: 55 },
  { month: 'Jun', current: 280, avg: 240 },
  { month: 'Jul', current: 450, avg: 410 },
  { month: 'Aug', current: 390, avg: 400 },
  { month: 'Sep', current: 250, avg: 220 },
  { month: 'Oct', current: 80, avg: 70 },
  { month: 'Nov', current: 30, avg: 25 },
  { month: 'Dec', current: 15, avg: 18 },
];

const affectedDistricts = [
  { year: '2019', count: 18 },
  { year: '2020', count: 24 },
  { year: '2021', count: 22 },
  { year: '2022', count: 35 },
  { year: '2023', count: 42 },
  { year: '2024 (Proj)', count: 38 },
];

const alertDist = [
  { name: 'Extreme', value: 12, color: 'var(--danger)' },
  { name: 'High', value: 28, color: 'var(--warning)' },
  { name: 'Moderate', value: 45, color: 'var(--moderate)' },
  { name: 'Low', value: 80, color: 'var(--success)' },
];

const HistoricalAnalysis: React.FC = () => {
  return (
    <div className="historical-page" style={{ padding: '2rem', height: '100%', overflowY: 'auto' }}>
      <div className="header" style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Historical Analysis & Trends</h1>
        <p style={{ color: 'var(--text-muted)' }}>10-year longitudinal disaster data for Bihar Region</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ height: '400px' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={18} color="var(--primary)" /> Seasonal Rainfall vs. 10yr Average
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={rainfallData}>
              <defs>
                <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip 
                contentStyle={{ background: '#0f172a', border: '1px solid var(--border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--text)' }}
              />
              <Area type="monotone" dataKey="current" stroke="var(--primary)" fillOpacity={1} fill="url(#colorCurrent)" name="Current Year" />
              <Area type="monotone" dataKey="avg" stroke="var(--text-muted)" fillOpacity={0} strokeDasharray="5 5" name="10yr Average" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
           <h3 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={18} color="var(--warning)" /> Alert Severity Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={alertDist}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {alertDist.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="insight-card" style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
             <p style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
               <strong>AI Insight:</strong> Extreme alerts have increased by 15% YoY, correlating with a 2.1°C rise in local mean surface temperature.
             </p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        <div className="glass-panel">
          <h3 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={18} color="var(--primary)" /> Districts Affected (Severe)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
             <BarChart data={affectedDistricts}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
             </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel">
           <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Seasonal Risk Map (10yr Aggregate)</h3>
           <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
              <table style={{ width: '100%', fontSize: '0.75rem', borderCollapse: 'collapse' }}>
                 <thead>
                   <tr style={{ textAlign: 'left', opacity: 0.6 }}>
                      <th style={{ padding: '0.5rem' }}>District</th>
                      <th style={{ padding: '0.5rem' }}>Avg Duration</th>
                      <th style={{ padding: '0.5rem' }}>Max Depth</th>
                      <th style={{ padding: '0.5rem' }}>Trend</th>
                   </tr>
                 </thead>
                 <tbody>
                    {['Patna', 'Samastipur', 'Katihar', 'Saharsa'].map(d => (
                      <tr key={d} style={{ borderBottom: '1px solid var(--border)' }}>
                         <td style={{ padding: '0.75rem 0.5rem', fontWeight: 600 }}>{d}</td>
                         <td style={{ padding: '0.75rem 0.5rem' }}>42 days</td>
                         <td style={{ padding: '0.75rem 0.5rem' }}>1.8m</td>
                         <td style={{ padding: '0.75rem 0.5rem', color: 'var(--danger)' }}>↑ Rising</td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalAnalysis;
