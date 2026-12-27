import { describe, expect, it } from 'vitest';
import { buildSsmsSqlScript, buildVotesCsv } from '../sqlExport';
import { createEmptyVoteCounts } from '../voteSchema';

describe('sqlExport for SSMS & CSV', () => {
  it('generates valid idempotent T-SQL with Unicode N literals and escaped single quotes', () => {
    const counts = createEmptyVoteCounts();
    counts.weather.sunny = 5;
    counts.blindbox.card_05 = 3;

    const sql = buildSsmsSqlScript(counts, '2026-12-27T10:00:00.000Z');
    expect(sql).toContain("IF OBJECT_ID(N'dbo.StudyAndMindVotes', N'U') IS NULL");
    expect(sql).toContain('CREATE TABLE dbo.StudyAndMindVotes');
    expect(sql).toContain("N'weather'");
    expect(sql).toContain("N'sunny'");
    expect(sql).toContain('5');
    expect(sql).toContain("N'blindbox'");
    expect(sql).toContain("N'card_05'");
    expect(sql).toContain('3');
    // Every SQL literal terminator should be followed only by whitespace, comma, paren, or semicolon.
    expect(sql).not.toMatch(/N'[^']*'[^'\s,);]/);
    expect(sql).toContain('SELECT CategoryTitle, OptionLabel, VoteCount');
  });

  it('generates UTF-8 BOM CSV with escaped quotes for Excel', () => {
    const counts = createEmptyVoteCounts();
    counts.weather.cloudy = 7;

    const csv = buildVotesCsv(counts, '2026-12-27T10:00:00.000Z');
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('snapshot_at,category,option_key,option_label,vote_count');
    expect(csv).toContain('weather,cloudy');
    expect(csv).toContain('""bắt đầu làm bài thì sẽ làm dở""');
    expect(csv).toContain(',7');
  });
});
