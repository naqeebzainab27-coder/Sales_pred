import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { fetchCustomerSegments, fetchChurnRisk } from '../utils/api'

export default function Customers() {
  const [segments, setSegments] = useState([])
  const [churn, setChurn] = useState(null)

  useEffect(() => {
    fetchCustomerSegments().then(setSegments).catch(console.error)
    fetchChurnRisk(0.5).then(setChurn).catch(console.error)
  }, [])

  const riskColor = (r) => r > 0.7 ? 'var(--red)' : r > 0.4 ? 'var(--yellow)' : 'var(--green)'

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Customer Intelligence</div>
        <div className="page-sub">Segmentation, LTV analysis & churn prediction</div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Customer Segments</div>
          {segments.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={segments}>
                <XAxis dataKey="segment" tick={{fill:'#e2e8f0',fontSize:12}} tickLine={false} axisLine={false} />
                <YAxis tick={{fill:'#64748b',fontSize:11}} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{background:'#111827',border:'1px solid #1e2d47',borderRadius:'8px',color:'#e2e8f0'}} />
                <Bar dataKey="count" fill="#00d4ff" radius={[4,4,0,0]} name="Customers" />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="loading"><div className="spinner"/></div>}
        </div>

        <div className="card">
          <div className="card-title">Avg Lifetime Value by Segment</div>
          {segments.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={segments}>
                <XAxis dataKey="segment" tick={{fill:'#e2e8f0',fontSize:12}} tickLine={false} axisLine={false} />
                <YAxis tick={{fill:'#64748b',fontSize:11}} tickLine={false} axisLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{background:'#111827',border:'1px solid #1e2d47',borderRadius:'8px',color:'#e2e8f0'}} formatter={v=>[`$${Number(v).toFixed(0)}`,'Avg LTV']} />
                <Bar dataKey="avg_ltv" fill="#7c3aed" radius={[4,4,0,0]} name="Avg LTV" />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="loading"><div className="spinner"/></div>}
        </div>
      </div>

      <div className="card">
        <div className="card-title">High Churn Risk Customers</div>
        {churn ? (
          <>
            <div style={{marginBottom:16, display:'flex', gap:16}}>
              <span style={{color:'var(--red)',fontFamily:'var(--font-head)',fontSize:22,fontWeight:800}}>{churn.total_at_risk}</span>
              <span style={{color:'var(--muted)',fontSize:13,alignSelf:'center'}}>customers at risk (churn prob ≥ 50%)</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Customer</th><th>Segment</th><th>LTV</th><th>Churn Risk</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {churn.customers.map(c => (
                  <tr key={c.id}>
                    <td style={{color:'#e2e8f0'}}>{c.name}</td>
                    <td><span style={{background:'rgba(124,58,237,0.15)',color:'#a78bfa',padding:'2px 8px',borderRadius:4,fontSize:11}}>{c.segment}</span></td>
                    <td style={{color:'var(--accent)'}}>${Number(c.lifetime_value).toFixed(0)}</td>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:8}}>
                        <div style={{width:60,height:4,background:'var(--border)',borderRadius:2}}>
                          <div style={{width:`${c.churn_risk*100}%`,height:'100%',background:riskColor(c.churn_risk),borderRadius:2}} />
                        </div>
                        <span style={{color:riskColor(c.churn_risk),fontSize:12}}>{Math.round(c.churn_risk*100)}%</span>
                      </div>
                    </td>
                    <td><span style={{color:c.is_active?'var(--green)':'var(--red)',fontSize:11}}>{c.is_active?'Active':'Inactive'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : <div className="loading"><div className="spinner"/></div>}
      </div>
    </div>
  )
}
