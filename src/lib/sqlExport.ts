import { getTopicLabel, type AudienceQuestion } from './questionSchema';
import { VOTE_CATEGORIES, type VoteCounts } from './voteSchema';

function sqlString(value: string): string {
  return `N'${value.replace(/'/g, "''")}'`;
}

function csvCell(value: string | number): string {
  const text = String(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function buildSsmsSqlScript(counts: VoteCounts, snapshotAtIso: string): string {
  const rows: string[] = [];
  for (const cat of VOTE_CATEGORIES) {
    for (const opt of cat.options) {
      const value = Math.max(0, Math.floor(counts[cat.id]?.[opt.key] ?? 0));
      rows.push(
        `  (${sqlString(snapshotAtIso)}, ${sqlString(cat.id)}, ${sqlString(cat.title)}, ${sqlString(opt.key)}, ${sqlString(opt.label)}, ${value})`,
      );
    }
  }

  return [
    '-- AP LUC HOC TAP & BIEN PHAP DOI DAU - Anonymous Vote Snapshot for SQL Server (SSMS)',
    '-- Note: Du lieu thong ke binh chon an danh cua Talkshow Online.',
    `-- Snapshot (UTC): ${snapshotAtIso}`,
    '',
    "IF OBJECT_ID(N'dbo.StudyAndMindVotes', N'U') IS NULL",
    'BEGIN',
    '  CREATE TABLE dbo.StudyAndMindVotes (',
    '    Id INT IDENTITY(1,1) PRIMARY KEY,',
    '    SnapshotAt NVARCHAR(40) NOT NULL,',
    '    CategoryKey NVARCHAR(40) NOT NULL,',
    '    CategoryTitle NVARCHAR(150) NOT NULL,',
    '    OptionKey NVARCHAR(40) NOT NULL,',
    '    OptionLabel NVARCHAR(300) NOT NULL,',
    '    VoteCount INT NOT NULL',
    '  );',
    'END;',
    'GO',
    '',
    `DELETE FROM dbo.StudyAndMindVotes WHERE SnapshotAt = ${sqlString(snapshotAtIso)};`,
    'INSERT INTO dbo.StudyAndMindVotes (SnapshotAt, CategoryKey, CategoryTitle, OptionKey, OptionLabel, VoteCount)',
    'VALUES',
    `${rows.join(',\n')};`,
    'GO',
    '',
    '-- Xem ket qua nhanh sau khi Execute (F5):',
    'SELECT CategoryTitle, OptionLabel, VoteCount',
    'FROM dbo.StudyAndMindVotes',
    `WHERE SnapshotAt = ${sqlString(snapshotAtIso)}`,
    'ORDER BY Id;',
    '',
  ].join('\n');
}

export function buildVotesCsv(counts: VoteCounts, snapshotAtIso: string): string {
  const lines = ['snapshot_at,category,option_key,option_label,vote_count'];
  for (const cat of VOTE_CATEGORIES) {
    for (const opt of cat.options) {
      const value = Math.max(0, Math.floor(counts[cat.id]?.[opt.key] ?? 0));
      lines.push(
        [
          csvCell(snapshotAtIso),
          csvCell(cat.id),
          csvCell(opt.key),
          csvCell(opt.label),
          csvCell(value),
        ].join(','),
      );
    }
  }
  return `\uFEFF${lines.join('\n')}\n`;
}

export function buildQuestionsCsv(questions: AudienceQuestion[], snapshotAtIso: string): string {
  const lines = ['snapshot_at,id,topic,status,created_at,content'];
  for (const q of questions) {
    lines.push(
      [
        csvCell(snapshotAtIso),
        csvCell(q.id),
        csvCell(getTopicLabel(q.topic)),
        csvCell(q.answered ? 'Đã giải đáp' : 'Chưa giải đáp'),
        csvCell(q.createdAt),
        csvCell(q.content),
      ].join(','),
    );
  }
  return `\uFEFF${lines.join('\n')}\n`;
}

export function downloadTextFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
