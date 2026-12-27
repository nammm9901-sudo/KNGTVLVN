import { useEffect, useState } from 'react';
import { AlertTriangle, Database, Download, RefreshCw } from 'lucide-react';
import { buildSsmsSqlScript, buildVotesCsv, downloadTextFile } from '../lib/sqlExport';
import { fetchVoteStats } from '../lib/votesClient';
import {
  getVoteTotal,
  VOTE_CATEGORIES,
  type VoteCounts,
} from '../lib/voteSchema';

export function StatsPage() {
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [counts, setCounts] = useState<VoteCounts | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string>('');

  async function loadStats() {
    setLoading(true);
    setError(null);
    const data = await fetchVoteStats();
    setConfigured(data.configured);
    if (data.counts) {
      setCounts(data.counts);
      setUpdatedAt(data.updatedAt ?? new Date().toISOString());
    } else {
      setCounts(null);
      setError(data.error ?? 'Chưa tải được dữ liệu bình chọn.');
    }
    setLoading(false);
  }

  useEffect(() => {
    void loadStats();
  }, []);

  function handleDownloadSql() {
    if (!counts) return;
    const stamp = updatedAt || new Date().toISOString();
    const dateTag = stamp.slice(0, 10);
    downloadTextFile(
      buildSsmsSqlScript(counts, stamp),
      `study-and-mind-votes-${dateTag}.sql`,
      'application/sql;charset=utf-8',
    );
  }

  function handleDownloadCsv() {
    if (!counts) return;
    const stamp = updatedAt || new Date().toISOString();
    const dateTag = stamp.slice(0, 10);
    downloadTextFile(
      buildVotesCsv(counts, stamp),
      `study-and-mind-votes-${dateTag}.csv`,
      'text/csv;charset=utf-8',
    );
  }

  const formattedTime = updatedAt
    ? new Date(updatedAt).toLocaleString('vi-VN')
    : '';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
            Thống kê ẩn danh · Không lưu DASS-21
          </p>
          <h1 className="text-2xl font-extrabold text-[#2f3437]">Tổng hợp bình chọn</h1>
          {formattedTime && (
            <p className="text-xs text-[#5c6469]">Cập nhật lúc: {formattedTime}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => void loadStats()}
          disabled={loading}
          className="px-3.5 min-h-10 rounded-xl bg-white border border-[#2f3437]/12 text-xs font-bold text-[#2f3437] inline-flex items-center gap-1.5 hover:bg-[#e6f0ec] disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Làm mới
        </button>
      </div>

      {!configured && (
        <section className="rounded-2xl bg-[#fdf4df] border border-[#f4c97a] p-5 space-y-2.5 text-xs leading-relaxed text-[#7c5811]">
          <p className="font-bold flex items-center gap-1.5 text-sm">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Cần kết nối Upstash Redis (free) trên Vercel để bắt đầu lưu số lượt
          </p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>
              Mở project <strong>study-and-mind</strong> trên Vercel → tab <strong>Storage</strong> →{' '}
              <strong>Create Database</strong> → chọn <strong>Upstash Redis</strong> (gói Free).
            </li>
            <li>Bấm <strong>Connect Project</strong> để Vercel tự gắn biến môi trường.</li>
            <li>Vào tab <strong>Deployments</strong> → <strong>Redeploy</strong> bản mới nhất.</li>
          </ol>
          {error && <p className="text-[11px] opacity-80">Chi tiết: {error}</p>}
        </section>
      )}

      {configured && error && (
        <div className="rounded-2xl bg-[#fbeae7] border border-[#d97766] p-4 text-xs text-[#8c2d23]">
          {error}
        </div>
      )}

      {counts && (
        <>
          <section className="soft-card p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2f3437]">
              <Database className="w-4 h-4 text-[#4f7f70]" />
              Xuất dữ liệu để lưu trên máy bằng SSMS hoặc Excel
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadSql}
                className="min-h-11 px-4 rounded-xl bg-[#6b9e8e] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#4f7f70] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Tải file SQL cho SSMS (.sql)
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="min-h-11 px-4 rounded-xl bg-white border border-[#2f3437]/15 text-[#2f3437] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#f2ece2] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Tải CSV (Excel)
              </button>
            </div>
            <p className="text-[11px] text-[#5c6469] leading-relaxed">
              Mở file <code>.sql</code> trong <strong>SQL Server Management Studio (SSMS)</strong>, chọn database của bạn rồi bấm <strong>Execute (F5)</strong> để tạo bảng <code>dbo.StudyAndMindVotes</code> và nạp toàn bộ số lượt bình chọn.
            </p>
          </section>

          <div className="space-y-4">
            {VOTE_CATEGORIES.map((category) => {
              const total = getVoteTotal(counts, category.id);
              return (
                <section key={category.id} className="soft-card p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-extrabold text-[#2f3437]">{category.title}</h2>
                      <p className="text-xs text-[#5c6469]">{category.description}</p>
                    </div>
                    <span className="text-xs font-bold text-[#4f7f70] bg-[#e6f0ec] px-2.5 py-1 rounded-full whitespace-nowrap">
                      {total} lượt
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {category.options.map((option) => {
                      const value = counts[category.id]?.[option.key] ?? 0;
                      const pct = total > 0 ? Math.round((value / total) * 100) : 0;
                      return (
                        <div key={option.key} className="space-y-1">
                          <div className="flex items-baseline justify-between gap-2 text-xs">
                            <span className="font-medium text-[#2f3437]">{option.label}</span>
                            <span className="font-bold text-[#2f3437] tabular-nums shrink-0">
                              {value} <span className="text-[#5c6469] font-normal">({pct}%)</span>
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-[#f2ece2] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#6b9e8e] transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
