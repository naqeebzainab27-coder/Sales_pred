import { useEffect, useState } from 'react'
import { fetchExecutiveSummary } from '../utils/api'

export default function Reports() {
  const [report, setReport] = useState(null)

  useEffect(() => {
    fetchExecutiveSummary().then(setReport).catch(console.error)
  }, [])

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Automated Reports</div>
        <div className="page-sub">AI-generated business insights & recommendations</div>
      </div>

      {report ? (
        <>
          <div className="card" style={{marginBottom:24}}>
            <div className="card-title">Executive Summary</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:12,marginTop:4}}>
              {report.highlights.map((h,i) => (
                <div key={i} style={{background:'var(--bg2)',borderRadius:8,padding:'12px 16px',display:'flex',gap:10,alignItems:'center'}}>
                  <span style={{color:'var(--accent)',fontSize:18}}>◈</span>
                  <span style={{fontSize:14,color:'var(--text)'}}>{h}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">Strategic Recommendations</div>
            <div style={{display:'flex',flexDirection:'column',gap:12,marginTop:4}}>
              {report.recommendations.map((r,i) => (
                <div key={i} style={{display:'flex',gap:14,alignItems:'flex-start'}}>
                  <span style={{color:'var(--green)',fontFamily:'var(--font-head)',fontWeight:800,minWidth:24}}>{String(i+1).padStart(2,'0')}</span>
                  <p style={{fontSize:14,color:'var(--text)',lineHeight:1.6}}>{r}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="card"><div className="loading"><div className="spinner"/><span>Generating report...</span></div></div>
      )}
    </div>
  )
}
