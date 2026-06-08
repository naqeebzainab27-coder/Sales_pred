import { useEffect, useState } from 'react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { fetchKPIs, fetchMonthlyTrend, fetchSalesByRegion, fetchTopProducts } from '../utils/api'

const COLORS = ['#00d4ff', '#7c3aed', '#10b981', '#f59e0b', '#ef4444']

const fmt = (n) => n >= 1e6 ? `$${(n/1e6).toFixed(1)}M` : n >= 1e3 ? `$${(n/1e3).toFixed(0)}K` : `$${n}`

export default function Dashboard() {
  const [kpis, setKpis] = useState(null)
  const [trend, setTrend] = useState([])
  const [regions, setRegions] = useState([])
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetchKPIs().then(setKpis).catch(console.error)
    fetchMonthlyTrend().then(setTrend).catch(console.error)
    fetchSalesByRegion().then(setRegions).catch(console.error)
    fetchTopProducts().then(setProducts).catch(console.error)
  }, [])

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Business Dashboard</div>
        <div className="page-sub">Real-time KPIs & performance metrics</div>
      </div>

      <div className="grid-4">
        {kpis ? <>
          <div className="card">
            <div className="card-title">Total Revenue</div>
            <div className="kpi-value">{fmt(kpis.total_revenue)}</div>
            <span className="kpi-badge badge-up">↑ {kpis.revenue_growth_pct}%</span>
          </div>
          <div className="card">
            <div className="card-title">Total Orders</div>
            <div className="kpi-value">{kpis.total_orders.toLocaleString()}</div>
            <span className="kpi-badge badge-up">↑ 8.2%</span>
          </div>
          <div className="card">
            <div className="card-title">Avg Order Value</div>
            <div className="kpi-value">{fmt(kpis.avg_order_value)}</div>
            <span className="kpi-badge badge-up">↑ 3.1%</span>
          </div>
          <div className="card">
            <div className="card-title">Active Customers</div>
            <div className="kpi-value">{kpis.active_customers}</div>
            <span className="kpi-badge badge-warn">⚠ {Math.round(kpis.avg_churn_risk * 100)}% churn risk</span>
          </div>
        </> : <div className="card" style={{gridColumn:'1/-1'}}><div className="loading"><div className="spinner"/><span>Loading KPIs...</span></div></div>}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Monthly Revenue Trend</div>
          {trend.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{fill:'#64748b', fontSize:11}} tickLine={false} axisLine={false} />
                <YAxis tick={{fill:'#64748b', fontSize:11}} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{background:'#111827',border:'1px solid #1e2d47',borderRadius:'8px',color:'#e2e8f0'}} formatter={v => [`$${v.toFixed(0)}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#00d4ff" fill="url(#rev)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          ) : <div className="loading"><div className="spinner"/></div>}
        </div>

        <div className="card">
          <div className="card-title">Sales by Region</div>
          {regions.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={regions} dataKey="revenue" nameKey="region" cx="50%" cy="50%" outerRadius={80} label={({region}) => region}>
                  {regions.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{background:'#111827',border:'1px solid #1e2d47',borderRadius:'8px',color:'#e2e8f0'}} formatter={v => [`$${v.toFixed(0)}`, 'Revenue']} />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="loading"><div className="spinner"/></div>}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Top Products by Revenue</div>
        {products.length > 0 ? (
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={products} layout="vertical">
              <XAxis type="number" tick={{fill:'#64748b',fontSize:11}} tickLine={false} axisLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="product" tick={{fill:'#e2e8f0',fontSize:12}} tickLine={false} axisLine={false} width={130} />
              <Tooltip contentStyle={{background:'#111827',border:'1px solid #1e2d47',borderRadius:'8px',color:'#e2e8f0'}} formatter={v=>[`$${v.toFixed(0)}`,'Revenue']}/>
              <Bar dataKey="revenue" fill="#7c3aed" radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : <div className="loading"><div className="spinner"/></div>}
      </div>
    </div>
  )
}
