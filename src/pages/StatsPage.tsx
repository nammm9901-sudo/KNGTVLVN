import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Database,
  Download,
  Gift,
  Lock,
  MessageSquareText,
  RefreshCw,
  RotateCcw,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import { buildHashHref } from '../lib/hashRoute';
import { getTopicLabel, type AudienceQuestion } from '../lib/questionSchema';
import { deleteQuestion, fetchQuestions, setQuestionAnswered } from '../lib/questionsClient';
import { fetchSettings, setBlindBoxOpen } from '../lib/settingsClient';
import {
  buildQuestionsCsv,
  buildSsmsSqlScript,
  buildVotesCsv,
  downloadTextFile,
} from '../lib/sqlExport';
import { fetchVoteStats, resetVoteStats } from '../lib/votesClient';
import {
  createEmptyVoteCounts,
  getVoteTotal,
  VOTE_CATEGORIES,
  type VoteCounts,
} from '../lib/voteSchema';

type QuestionFilter = 'all' | 'pending' | 'answered';
const QUESTIONS_PER_PAGE = 10;

export function StatsPage() {
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [counts, setCounts] = useState<VoteCounts | null>(null);
  const [questions, setQuestions] = useState<AudienceQuestion[] | null>(null);
  const [questionsError, setQuestionsError] = useState<string | null>(null);
  const [questionFilter, setQuestionFilter] = useState<QuestionFilter>('all');
  const [questionPage, setQuestionPage] = useState(1);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmResetVotes, setConfirmResetVotes] = useState(false);
  const [resettingVotes, setResettingVotes] = useState(false);
  const [resetVotesNotice, setResetVotesNotice] = useState<string | null>(null);
  const [blindBoxOpen, setBlindBoxOpenState] = useState(false);
  const [settingsConfigured, setSettingsConfigured] = useState(true);
  const [settingsError, setSettingsError] = useState<string | null>(null);
  const [togglingBlindBox, setTogglingBlindBox] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string>('');

  async function loadStats() {
    setLoading(true);
    setError(null);
    setQuestionsError(null);
    setSettingsError(null);
    setConfirmDeleteId(null);
    setConfirmResetVotes(false);
    setResetVotesNotice(null);

    const [voteData, questionData, settingsData] = await Promise.all([
      fetchVoteStats(),
      fetchQuestions(),
      fetchSettings(),
    ]);

    const isConfigured =
      voteData.configured || questionData.configured || settingsData.configured;
    setConfigured(isConfigured);
    setSettingsConfigured(settingsData.configured);

    if (!settingsData.error) {
      setBlindBoxOpenState(settingsData.blindBoxOpen);
    } else if (settingsData.configured) {
      setSettingsError(settingsData.error);
    }

    if (voteData.counts) {
      setCounts(voteData.counts);
    } else {
      setCounts(null);
      setError(voteData.error ?? 'Chưa tải được dữ liệu bình chọn.');
    }

    if (questionData.questions) {
      setQuestions(questionData.questions);
    } else {
      setQuestions(null);
      setQuestionsError(questionData.error ?? 'Chưa tải được danh sách câu hỏi.');
    }

    if (voteData.counts || questionData.questions || settingsData.configured) {
      setUpdatedAt(
        voteData.updatedAt ??
          questionData.updatedAt ??
          settingsData.updatedAt ??
          new Date().toISOString(),
      );
    }

    setLoading(false);
  }

  async function handleToggleBlindBox() {
    const nextOpen = !blindBoxOpen;
    setTogglingBlindBox(true);
    setSettingsError(null);

    const result = await setBlindBoxOpen(nextOpen);
    setTogglingBlindBox(false);

    if (!result.ok) {
      setSettingsError(result.error ?? 'Không cập nhật được trạng thái Blind Box.');
      return;
    }

    setBlindBoxOpenState(nextOpen);
    setUpdatedAt(result.updatedAt ?? new Date().toISOString());
  }

  useEffect(() => {
    void loadStats();
  }, []);

  async function handleToggleAnswered(question: AudienceQuestion) {
    const nextAnswered = !question.answered;
    setConfirmDeleteId(null);
    setUpdatingId(question.id);
    setQuestionsError(null);

    const result = await setQuestionAnswered(question.id, nextAnswered);
    setUpdatingId(null);

    if (!result.ok) {
      setQuestionsError(result.error ?? 'Không cập nhật được trạng thái câu hỏi.');
      return;
    }

    setQuestions((prev) =>
      prev
        ? prev.map((item) =>
            item.id === question.id ? { ...item, answered: nextAnswered } : item,
          )
        : prev,
    );
  }

  async function handleConfirmDeleteQuestion(question: AudienceQuestion) {
    setDeletingId(question.id);
    setQuestionsError(null);

    const result = await deleteQuestion(question.id);
    setDeletingId(null);
    setConfirmDeleteId(null);

    if (!result.ok) {
      setQuestionsError(result.error ?? 'Không xóa được câu hỏi.');
      return;
    }

    setQuestions((prev) => (prev ? prev.filter((item) => item.id !== question.id) : prev));
  }

  async function handleConfirmResetVotes() {
    setResettingVotes(true);
    setError(null);
    setResetVotesNotice(null);

    const result = await resetVoteStats();
    setResettingVotes(false);
    setConfirmResetVotes(false);

    if (!result.ok) {
      setError(result.error ?? 'Không dọn được dữ liệu lựa chọn.');
      return;
    }

    setCounts(result.counts ?? createEmptyVoteCounts());
    setUpdatedAt(result.updatedAt ?? new Date().toISOString());
    setResetVotesNotice('Đã dọn toàn bộ dữ liệu lựa chọn — danh sách câu hỏi được giữ nguyên.');
  }

  useEffect(() => {
    if (!confirmDeleteId && !confirmResetVotes) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setConfirmDeleteId(null);
        setConfirmResetVotes(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmDeleteId, confirmResetVotes]);

  function handleDownloadSql() {
    if (!counts) return;
    const stamp = updatedAt || new Date().toISOString();
    const dateTag = stamp.slice(0, 10);
    downloadTextFile(
      buildSsmsSqlScript(counts, stamp),
      `ap-luc-hoc-tap-votes-${dateTag}.sql`,
      'application/sql;charset=utf-8',
    );
  }

  function handleDownloadCsv() {
    if (!counts) return;
    const stamp = updatedAt || new Date().toISOString();
    const dateTag = stamp.slice(0, 10);
    downloadTextFile(
      buildVotesCsv(counts, stamp),
      `ap-luc-hoc-tap-votes-${dateTag}.csv`,
      'text/csv;charset=utf-8',
    );
  }

  function handleDownloadQuestionsCsv() {
    if (!questions) return;
    const stamp = updatedAt || new Date().toISOString();
    const dateTag = stamp.slice(0, 10);
    downloadTextFile(
      buildQuestionsCsv(questions, stamp),
      `ap-luc-hoc-tap-questions-${dateTag}.csv`,
      'text/csv;charset=utf-8',
    );
  }

  const formattedTime = updatedAt
    ? new Date(updatedAt).toLocaleString('vi-VN')
    : '';

  const totalQuestions = questions?.length ?? 0;
  const answeredCount = questions?.filter((q) => q.answered).length ?? 0;
  const pendingCount = totalQuestions - answeredCount;
  const filteredQuestions = (questions ?? []).filter((q) => {
    if (questionFilter === 'pending') return !q.answered;
    if (questionFilter === 'answered') return q.answered;
    return true;
  });
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / QUESTIONS_PER_PAGE));
  const currentPage = Math.min(questionPage, totalPages);
  const pageStart = (currentPage - 1) * QUESTIONS_PER_PAGE;
  const pagedQuestions = filteredQuestions.slice(pageStart, pageStart + QUESTIONS_PER_PAGE);

  return (
    <div className="section-enter space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
            Thống kê &amp; Hỏi đáp ẩn danh · Talkshow Online
          </p>
          <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-[#2f3437]">
            Tổng hợp bình chọn &amp; Câu hỏi
          </h1>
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
            Cần kết nối Upstash Redis (free) trên Vercel để bắt đầu lưu số lượt &amp; câu hỏi
          </p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>
              Mở project trên Vercel → tab <strong>Storage</strong> →{' '}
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

      <section className="soft-card p-5 space-y-3 border-2 border-[#6b9e8e]/30">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-[#2f3437] flex items-center gap-2">
              <Gift className="w-4.5 h-4.5 text-[#4f7f70]" />
              Điều khiển Blind Box
            </h2>
            <p className="text-xs leading-relaxed text-[#5c6469]">
              Mặc định đóng. Khi bật mở, người dùng tải lại trang <code>#/blindbox</code> (hoặc bấm
              Tải lại trang) để mở khóa hộp quà.
            </p>
          </div>
          <span
            className={`soft-pill inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ring-1 ring-inset ${
              blindBoxOpen
                ? 'bg-[#e6f0ec] text-[#285e42] ring-[#6b9e8e]/30'
                : 'bg-[#fdf4df] text-[#7c5811] ring-[#f4c97a]/80'
            }`}
          >
            {blindBoxOpen ? (
              <>
                <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                Đang mở
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                Đang đóng
              </>
            )}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={loading || togglingBlindBox || !settingsConfigured}
            aria-pressed={blindBoxOpen}
            onClick={() => void handleToggleBlindBox()}
            className={`btn-tactile min-h-11 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer ${
              blindBoxOpen
                ? 'bg-white border border-[#d97766]/55 text-[#8c2d23] hover:bg-[#fbeae7]'
                : 'btn-primary-sage text-white'
            }`}
          >
            {blindBoxOpen ? (
              <>
                <Lock className="w-4 h-4" aria-hidden="true" />
                {togglingBlindBox ? 'Đang đóng...' : 'Đóng Blind Box'}
              </>
            ) : (
              <>
                <Unlock className="w-4 h-4" aria-hidden="true" />
                {togglingBlindBox ? 'Đang mở...' : 'Mở Blind Box cho mọi người'}
              </>
            )}
          </button>

          <a
            href={buildHashHref('/blindbox')}
            className="text-xs font-bold text-[#4f7f70] hover:underline whitespace-nowrap px-2"
          >
            Xem trang Blind Box →
          </a>
        </div>

        {configured && settingsError && (
          <div className="rounded-xl bg-[#fbeae7] border border-[#d97766]/60 px-3.5 py-2.5 text-xs text-[#8c2d23]">
            {settingsError}
          </div>
        )}
      </section>

      <section id="questions" className="soft-card p-5 space-y-4 scroll-mt-20">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-0.5">
            <h2 className="text-base font-extrabold text-[#2f3437] flex items-center gap-2">
              <MessageSquareText className="w-4.5 h-4.5 text-[#4f7f70]" />
              Câu hỏi khán giả (Q&amp;A)
            </h2>
            <p className="text-xs text-[#5c6469]">
              Nhóm thuyết trình đánh dấu câu đã giải đáp khi trả lời trực tiếp.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#4f7f70] bg-[#e6f0ec] px-2.5 py-1 rounded-full whitespace-nowrap">
              {pendingCount} chờ / {totalQuestions} câu
            </span>
            {questions && questions.length > 0 && (
              <button
                type="button"
                onClick={handleDownloadQuestionsCsv}
                className="px-3 min-h-8 rounded-xl bg-white border border-[#2f3437]/15 text-[11px] font-bold text-[#2f3437] inline-flex items-center gap-1 hover:bg-[#f2ece2] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                CSV
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Tất cả (${totalQuestions})` },
                { id: 'pending', label: `Chưa giải đáp (${pendingCount})` },
                { id: 'answered', label: `Đã giải đáp (${answeredCount})` },
              ] as const
            ).map((tab) => {
              const active = questionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setQuestionFilter(tab.id);
                    setQuestionPage(1);
                    setConfirmDeleteId(null);
                  }}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#6b9e8e] border-[#6b9e8e] text-white'
                      : 'bg-[#faf7f2] border-[#2f3437]/10 text-[#5c6469] hover:bg-[#e6f0ec]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href={buildHashHref('/questions')}
            className="text-xs font-bold text-[#4f7f70] hover:underline whitespace-nowrap"
          >
            Mở trang gửi câu hỏi →
          </a>
        </div>

        {configured && questionsError && (
          <div className="rounded-xl bg-[#fbeae7] border border-[#d97766]/60 px-3.5 py-2.5 text-xs text-[#8c2d23]">
            {questionsError}
          </div>
        )}

        {questions && filteredQuestions.length === 0 && (
          <p className="rounded-xl bg-[#faf7f2] border border-[#2f3437]/8 p-4 text-xs text-[#5c6469] text-center">
            {totalQuestions === 0
              ? 'Chưa có câu hỏi nào được gửi về.'
              : 'Không có câu hỏi nào trong bộ lọc này.'}
          </p>
        )}

        {questions && pagedQuestions.length > 0 && (
          <div className="space-y-2.5">
            {pagedQuestions.map((question) => {
              const busy = updatingId === question.id || deletingId === question.id;
              const isConfirmingDelete = confirmDeleteId === question.id;
              const sentAt = new Date(question.createdAt).toLocaleString('vi-VN');
              return (
                <article
                  key={question.id}
                  className={`rounded-2xl p-4 border space-y-2.5 transition-colors ${
                    isConfirmingDelete
                      ? 'bg-[#fbeae7]/35 border-[#d97766]/55'
                      : question.answered
                        ? 'bg-[#e6f0ec]/45 border-[#6b9e8e]/30'
                        : 'bg-[#faf7f2] border-[#2f3437]/10'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-[#4f7f70] bg-white border border-[#6b9e8e]/25 px-2.5 py-0.5 rounded-full">
                        {getTopicLabel(question.topic)}
                      </span>
                      <span className="text-[#5c6469]">{sentAt}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleToggleAnswered(question)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold transition-colors cursor-pointer disabled:opacity-60 ${
                          question.answered
                            ? 'bg-[#6b9e8e] text-white hover:bg-[#4f7f70]'
                            : 'bg-white border border-[#2f3437]/15 text-[#2f3437] hover:bg-[#e6f0ec]'
                        }`}
                      >
                        {question.answered ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Đã giải đáp
                          </>
                        ) : (
                          <>
                            <Circle className="w-3.5 h-3.5" />
                            Đánh dấu đã trả lời
                          </>
                        )}
                      </button>

                      {isConfirmingDelete ? (
                        <div
                          role="group"
                          aria-label="Xác nhận xóa câu hỏi"
                          className="blindbox-reveal inline-flex items-center gap-1 p-0.5 rounded-full bg-[#fbeae7] border border-[#d97766]/45"
                        >
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void handleConfirmDeleteQuestion(question)}
                            aria-label="Xác nhận xóa câu hỏi"
                            title="Xác nhận xóa"
                            className="w-7 h-7 shrink-0 rounded-full bg-[#d97766] text-white inline-flex items-center justify-center hover:bg-[#c35f4f] transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => setConfirmDeleteId(null)}
                            aria-label="Hủy xóa câu hỏi"
                            title="Hủy"
                            className="w-7 h-7 shrink-0 rounded-full bg-white border border-[#2f3437]/15 text-[#5c6469] inline-flex items-center justify-center hover:bg-[#f2ece2] hover:text-[#2f3437] transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => {
                            setConfirmResetVotes(false);
                            setConfirmDeleteId(question.id);
                          }}
                          aria-label="Xóa câu hỏi"
                          title="Xóa câu hỏi"
                          className="w-7 h-7 shrink-0 rounded-full bg-white border border-[#2f3437]/15 text-[#5c6469] inline-flex items-center justify-center hover:bg-[#fbeae7] hover:border-[#d97766]/55 hover:text-[#8c2d23] transition-colors cursor-pointer disabled:opacity-60"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#2f3437] whitespace-pre-wrap break-words">
                    {question.content}
                  </p>
                </article>
              );
            })}
          </div>
        )}

        {questions && totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <span className="text-[#5c6469] tabular-nums">
              Hiển thị {pageStart + 1}–{pageStart + pagedQuestions.length} / {filteredQuestions.length} câu
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => {
                  setConfirmDeleteId(null);
                  setQuestionPage((prev) => Math.max(1, prev - 1));
                }}
                aria-label="Trang trước"
                className="px-2.5 min-h-8 rounded-full bg-white border border-[#2f3437]/15 text-[#2f3437] font-semibold inline-flex items-center gap-0.5 hover:bg-[#e6f0ec] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Trước
              </button>

              <span className="px-2 font-bold text-[#2f3437] tabular-nums whitespace-nowrap">
                {currentPage}/{totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  setConfirmDeleteId(null);
                  setQuestionPage((prev) => Math.min(totalPages, prev + 1));
                }}
                aria-label="Trang sau"
                className="px-2.5 min-h-8 rounded-full bg-white border border-[#2f3437]/15 text-[#2f3437] font-semibold inline-flex items-center gap-0.5 hover:bg-[#e6f0ec] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                Sau
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      {counts && (
        <>
          <section className="soft-card p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2f3437]">
              <Database className="w-4 h-4 text-[#4f7f70]" />
              Xuất dữ liệu để lưu trên máy bằng SSMS hoặc Excel
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadSql}
                className="btn-primary-sage min-h-11 px-4 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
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

              {confirmResetVotes ? (
                <div
                  role="group"
                  aria-label="Xác nhận dọn dữ liệu lựa chọn"
                  className="blindbox-reveal min-h-11 pl-3 pr-1.5 rounded-xl bg-[#fbeae7] border border-[#d97766]/50 inline-flex items-center gap-2 text-xs font-bold text-[#8c2d23]"
                >
                  <span>Dọn hết lượt chọn?</span>
                  <button
                    type="button"
                    disabled={resettingVotes}
                    onClick={() => void handleConfirmResetVotes()}
                    aria-label="Xác nhận dọn dữ liệu lựa chọn"
                    title="Xác nhận dọn dữ liệu"
                    className="w-7 h-7 shrink-0 rounded-full bg-[#d97766] text-white inline-flex items-center justify-center hover:bg-[#c35f4f] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={resettingVotes}
                    onClick={() => setConfirmResetVotes(false)}
                    aria-label="Hủy dọn dữ liệu lựa chọn"
                    title="Hủy"
                    className="w-7 h-7 shrink-0 rounded-full bg-white border border-[#2f3437]/15 text-[#5c6469] inline-flex items-center justify-center hover:bg-[#f2ece2] hover:text-[#2f3437] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={loading || resettingVotes}
                  onClick={() => {
                    setConfirmDeleteId(null);
                    setResetVotesNotice(null);
                    setConfirmResetVotes(true);
                  }}
                  className="min-h-11 px-4 rounded-xl bg-white border border-[#d97766]/45 text-[#8c2d23] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#fbeae7] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Dọn dữ liệu lựa chọn
                </button>
              )}
            </div>
            {resetVotesNotice && (
              <p
                role="status"
                aria-live="polite"
                className="rounded-xl bg-[#e6f0ec]/70 border border-[#6b9e8e]/30 px-3.5 py-2 text-xs font-medium text-[#285e42]"
              >
                {resetVotesNotice}
              </p>
            )}
            <p className="text-[11px] text-[#5c6469] leading-relaxed">
              Nút <strong>Dọn dữ liệu lựa chọn</strong> chỉ đặt lại toàn bộ số lượt bình chọn
              (Thời tiết nội tâm &amp; Blind Box) về 0, giữ nguyên danh sách câu hỏi khán giả. Mở
              file <code>.sql</code> trong <strong>SQL Server Management Studio (SSMS)</strong>,
              chọn database của bạn rồi bấm <strong>Execute (F5)</strong> để tạo bảng{' '}
              <code>dbo.StudyAndMindVotes</code> và nạp toàn bộ số lượt bình chọn.
            </p>
          </section>

          <div className="space-y-4">
            {VOTE_CATEGORIES.map((category) => {
              const total = getVoteTotal(counts, category.id);
              return (
                <section key={category.id} className="soft-card cv-auto p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-extrabold text-[#2f3437]">{category.title}</h2>
                      <p className="text-xs text-[#5c6469]">{category.description}</p>
                    </div>
                    <span className="soft-pill text-xs font-bold tabular-nums text-[#4f7f70] bg-[#e6f0ec] ring-1 ring-inset ring-[#6b9e8e]/20 px-2.5 py-1 rounded-full whitespace-nowrap">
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
                              className="progress-track h-full w-full rounded-full bg-gradient-to-r from-[#6b9e8e] to-[#5a9180]"
                              style={{ transform: `scaleX(${pct / 100})` }}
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
