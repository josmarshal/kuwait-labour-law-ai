import React from 'react';

export default function AdminDashboard() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">System Overview</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">Operational metrics for the RAG intelligence portal.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span className="text-xs font-bold text-green-700 uppercase tracking-widest">System Healthy</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard title="Active Legal Sources" value="4" trend="+0" />
        <MetricCard title="Indexed Articles" value="203" trend="+12" />
        <MetricCard title="Total Vector Chunks" value="1,450" trend="+84" />
        <MetricCard title="Abstention Rate" value="4.2%" trend="-1.1%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] p-6 rounded-xl shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-4">Pending Source Changes</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div>
                <div className="text-sm font-bold text-yellow-800">PAM Domestic Worker Update detected</div>
                <div className="text-xs text-yellow-600">Affects 14 chunks. Requires review.</div>
              </div>
              <button className="text-xs font-bold bg-white px-3 py-1.5 rounded border border-yellow-300 shadow-sm text-yellow-800 hover:bg-yellow-100">Review Diff</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
              <div>
                <div className="text-sm font-bold text-red-800">Failed Ingestion: PDF OCR Error</div>
                <div className="text-xs text-red-600">Private Sector Explanatory Note v2</div>
              </div>
              <button className="text-xs font-bold bg-white px-3 py-1.5 rounded border border-red-300 shadow-sm text-red-800 hover:bg-red-100">View Logs</button>
            </div>
          </div>
        </div>

        <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] p-6 rounded-xl shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-4">Query Quality Alerts</h2>
          <table className="w-full text-sm text-left">
            <thead className="text-[10px] uppercase text-[var(--color-text-muted)] border-b border-[var(--color-border-default)]">
              <tr>
                <th className="pb-2">Intent</th>
                <th className="pb-2">Evidence State</th>
                <th className="pb-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-default)] text-[var(--color-text-secondary)]">
              <tr>
                <td className="py-3 font-medium">Overtime limit</td>
                <td className="py-3"><span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px] font-bold">Source conflict</span></td>
                <td className="py-3 text-right"><button className="text-xs font-medium hover:underline text-[var(--color-brand-primary)]">Review Trace</button></td>
              </tr>
              <tr>
                <td className="py-3 font-medium">Maternity Leave</td>
                <td className="py-3"><span className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-[10px] font-bold">Low retrieval</span></td>
                <td className="py-3 text-right"><button className="text-xs font-medium hover:underline text-[var(--color-brand-primary)]">Review Trace</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, trend }: { title: string, value: string, trend: string }) {
  const isPositive = trend.startsWith('+');
  return (
    <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] p-6 rounded-xl shadow-sm">
      <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-2">{title}</div>
      <div className="flex items-end gap-3">
        <div className="text-3xl font-extrabold text-[var(--color-text-primary)] tabular-nums">{value}</div>
        <div className={`text-xs font-bold mb-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>{trend}</div>
      </div>
    </div>
  );
}
