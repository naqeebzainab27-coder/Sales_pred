import { useEffect, useState } from 'react'
import { ComposedChart, Line, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import { fetchForecast } from '../utils/api'

export default function Forecasting() {
  const [data, setData] = useState(null)
  const [periods, setPeriods] = useState(30)
  const [loading, setLoading] = useState(false)

  const load = (p) => {
    setLoading(true)
    fetchForecast(p).then(r => { setData(r); setLoading(false) }).catch(e => { console.error(e); setLoading(false) })
  }

  useEffect(() => { load(periods) }, [])

  const handleChange = (p) => { setPeriods(p); load(p) }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Sales Forecasting Engine</div>
        <div className="page-sub">ML-powered revenue predictions with confidence intervals</div>
      </div>

      <div className="card" style={{marginBottom:24}}>
        <div style={{display:'flex',gap:12,alignItems:'center',marginBottom:16}}>
          <span style={{color:'var(--muted)',fontSize:13}}>Forecast horizon:</span>
          {[7,14,30,60,90].map(p => (
            <button key={p} onClick={() => handleChange(p)} style={{
              padding:'6px 14px', borderRadius:6, border:'1px solid',
              borderColor: periods===p ? 'var(--accent)' : 'var(--border)',
              background: periods===p ? 'rgba(0,212,255,0.1)' : 'transparent',
              color: periods===p ? 'var(--accent)' : 'var(--muted)',
              cursor:'pointer', fontSize:13, fontFamily:'var(--font-body)'
            }}>{p} days</button>
          ))}
        </div>

        {loading ? (
          <div className="loading"><div className="spinner"/><span>Running ML models...</span></div>
        ) : data ? (
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={data.forecasts}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,71,0.5)" />
              <XAxis dataKey="day" tick={{fill:'#64748b',fontSize:11}} tickLine={false} label={{value:'Days ahead',position:'insideBottom',fill:'#64748b',fontSize:12}} />
              <YAxis tick={{fill:'#64748b',fontSize:11}} tickLine={false} axisLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{background:'#111827',border:'1px solid #1e2d47',borderRadius:'8px',color:'#e2e8f0'}} formatter={(v,n) => [`$${Number(v).toFixed(0)}`, n]} />
              <Legend />
              <Area type="monotone" dataKey="upper" fill="rgba(124,58,237,0.1)" stroke="none" name="Upper bound" />
              <Area type="monotone" dataKey="lower" fill="var(--bg)" stroke="none" name="Lower bound" />
              <Line type="monotone" dataKey="predicted" stroke="#00d4ff" strokeWidth={2.5} dot={false} name="Predicted revenue" />
              <Line type="monotone" dataKey="upper" stroke="#7c3aed" strokeWidth={1} strokeDasharray="4 4" dot={false} name="Upper CI" />
              <Line type="monotone" dataKey="lower" stroke="#7c3aed" strokeWidth={1} strokeDasharray="4 4" dot={false} name="Lower CI" />
            </ComposedChart>
          </ResponsiveContainer>
        ) : null}
      </div>

      {data && (
        <div className="grid-3">
          {[
            {label:'Forecasted Revenue', val:`$${(data.forecasts.reduce((s,d)=>s+d.predicted,0)/1000).toFixed(0)}K`, sub:`Over ${periods} days`},
            {label:'Avg Daily Revenue', val:`$${(data.forecasts.reduce((s,d)=>s+d.predicted,0)/data.forecasts.length/1000).toFixed(1)}K`, sub:'Per day estimate'},
            {label:'Confidence Width', val:`±${Math.round((data.forecasts[0].upper - data.forecasts[0].lower)/data.forecasts[0].predicted*50)}%`, sub:'95% CI band'},
          ].map((m,i) => (
            <div key={i} className="card">
              <div className="card-title">{m.label}</div>
              <div className="kpi-value">{m.val}</div>
              <div style={{color:'var(--muted)',fontSize:12,marginTop:6}}>{m.sub}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
