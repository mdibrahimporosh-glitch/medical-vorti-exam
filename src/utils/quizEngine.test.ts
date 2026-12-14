import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, ALL_TYPES, CHAPTERS, TYPES_BY_CHAPTER } from '../data/index';
import {
  ANTI_REPEAT_BUFFER_SIZE,
  STORAGE_KEY,
  buildRoundRobinOrder,
  calculateMedicalScore,
  countMasteredTypes,
  createDefaultProgress,
  filterMasterTypes,
  formatOvertimeTimer,
  formatScore,
  getQuizPool,
  isTypeMastered,
  loadProgress,
  recordAnswerInProgress,
  saveProgress,
  selectNextQuestion,
} from './quizEngine';

test('data integrity: 5 chapters, 34 master types, 278 real Chorcha questions total', () => {
  assert.equal(CHAPTERS.length, 5);
  assert.equal(ALL_TYPES.length, 34);

  const expectedCounts = { ch1: 7, ch2: 7, ch3: 6, ch4: 7, ch5: 7 };
  for (const ch of CHAPTERS) {
    const chTypes = TYPES_BY_CHAPTER[ch.id];
    assert.equal(chTypes.length, expectedCounts[ch.id], `Chapter ${ch.id} type count`);
    const sum = chTypes.reduce((acc, t) => acc + t.questionCount, 0);
    assert.equal(sum, ch.questionCount, `Chapter ${ch.id} Chorcha question count sum`);
  }

  const grandTotal = ALL_TYPES.reduce((acc, t) => acc + t.questionCount, 0);
  assert.equal(grandTotal, 278);
});

test('question bank quality: 300+ unique MCQs, >=8 per type, 4 unique options each', () => {
  assert.ok(ALL_QUESTIONS.length >= 300, `Expected >= 300 questions, got ${ALL_QUESTIONS.length}`);

  const seenIds = new Set<string>();
  const countByType = new Map<string, number>();

  for (const q of ALL_QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
    seenIds.add(q.id);

    assert.equal(q.options.length, 4, `Question ${q.id} must have 4 options`);
    const uniqueOptions = new Set(q.options.map((opt) => opt.trim()));
    assert.equal(uniqueOptions.size, 4, `Question ${q.id} has duplicate options`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.ok(q.explanation.trim().length > 10, `Question ${q.id} missing explanation`);
    assert.ok(q.memoryTrick.trim().length > 5, `Question ${q.id} missing memory trick`);

    countByType.set(q.typeId, (countByType.get(q.typeId) ?? 0) + 1);
  }

  for (const t of ALL_TYPES) {
    const cnt = countByType.get(t.id) ?? 0;
    assert.ok(cnt >= 8, `Type ${t.id} has only ${cnt} questions (need >= 8)`);
  }

  const diagramPool = getQuizPool(ALL_QUESTIONS, 'diagram');
  const trapPool = getQuizPool(ALL_QUESTIONS, 'trap');
  assert.ok(diagramPool.length >= 35, `Expected >= 35 diagram questions, got ${diagramPool.length}`);
  assert.ok(trapPool.length >= 50, `Expected >= 50 trap questions, got ${trapPool.length}`);
});

test('medical scoring math (+1.00 correct, -0.25 wrong) and formatting', () => {
  assert.equal(calculateMedicalScore(1, 0), 1);
  assert.equal(calculateMedicalScore(1, 1), 0.75);
  assert.equal(calculateMedicalScore(0, 1), -0.25);
  assert.equal(calculateMedicalScore(4, 4), 3);
  assert.equal(formatScore(0.75), '+0.75');
  assert.equal(formatScore(-0.25), '-0.25');
  assert.equal(formatScore(0), '0.00');
});

test('30-second negative overtime timer formatting', () => {
  assert.deepEqual(formatOvertimeTimer(30), { label: '30s', isOvertime: false, isWarning: false });
  assert.deepEqual(formatOvertimeTimer(10), { label: '10s', isOvertime: false, isWarning: true });
  assert.deepEqual(formatOvertimeTimer(0), { label: '0s', isOvertime: false, isWarning: true });
  assert.deepEqual(formatOvertimeTimer(-1), { label: '-1s', isOvertime: true, isWarning: false });
  assert.deepEqual(formatOvertimeTimer(-14), { label: '-14s', isOvertime: true, isWarning: false });
});

test('Round-Robin rotation and 6-question anti-repeat buffer', () => {
  const pool = getQuizPool(ALL_QUESTIONS, 'rapid');
  const ordered = buildRoundRobinOrder(pool);
  // First 34 questions in round-robin must come from 34 distinct types
  const first34Types = new Set(ordered.slice(0, 34).map((q) => q.typeId));
  assert.equal(first34Types.size, 34);

  // Single-type pool (9 questions) with 6-question anti-repeat buffer never repeats within 6 turns
  const typePool = getQuizPool(ALL_QUESTIONS, 'type', 'ch1_t1');
  let recent: string[] = [];
  let rrMap: Record<string, number> = {};
  const pickedSequence: string[] = [];

  for (let i = 0; i < 12; i++) {
    const res = selectNextQuestion(typePool, 'type:ch1_t1', recent, rrMap);
    assert.ok(res.question);
    const windowBefore = pickedSequence.slice(-ANTI_REPEAT_BUFFER_SIZE);
    assert.ok(
      !windowBefore.includes(res.question.id),
      `Question ${res.question.id} repeated inside 6-question buffer at turn ${i}`,
    );
    pickedSequence.push(res.question.id);
    recent = res.nextRecentIds;
    rrMap = { ...rrMap, 'type:ch1_t1': res.nextPointer };
  }
});

test('progress recording, mastery calculation, and localStorage persistence under mat_bio_phase1_v1', () => {
  const memoryStore = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => memoryStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memoryStore.set(k, v);
    },
  };

  let progress = createDefaultProgress();
  const sampleQs = ALL_QUESTIONS.filter((q) => q.typeId === 'ch1_t1').slice(0, 4);

  progress = recordAnswerInProgress(progress, sampleQs[0], true);
  progress = recordAnswerInProgress(progress, sampleQs[1], true);
  assert.equal(isTypeMastered(progress.typeStats['ch1_t1']), false); // only 2 attempts

  progress = recordAnswerInProgress(progress, sampleQs[2], true);
  assert.equal(isTypeMastered(progress.typeStats['ch1_t1']), true); // 3/3 = 100%

  progress = recordAnswerInProgress(progress, sampleQs[3], false);
  assert.equal(progress.netScore, 2.75); // 3 * 1 - 1 * 0.25
  assert.equal(isTypeMastered(progress.typeStats['ch1_t1']), true); // 3/4 = 75%
  assert.equal(countMasteredTypes(ALL_TYPES, progress.typeStats), 1);

  saveProgress(progress, mockStorage);
  assert.ok(memoryStore.has(STORAGE_KEY));
  const reloaded = loadProgress(mockStorage);
  assert.equal(reloaded.totalPracticed, 4);
  assert.equal(reloaded.netScore, 2.75);
  assert.equal(reloaded.typeStats['ch1_t1'].correct, 3);
});

test('filtering by chapter, importance, memory strategy, and search query', () => {
  const ch3Rhymes = filterMasterTypes(ALL_TYPES, {
    chapterId: 'ch3',
    importance: 'highest',
    memoryStrategy: 'rhyme',
    searchQuery: 'হাইপোগ্লোসাল',
  });
  assert.equal(ch3Rhymes.length, 1);
  assert.equal(ch3Rhymes[0].id, 'ch3_t3');

  const mediumCh1 = filterMasterTypes(ALL_TYPES, {
    chapterId: 'ch1',
    importance: 'medium',
    memoryStrategy: 'all',
    searchQuery: '',
  });
  assert.equal(mediumCh1.length, 2);
});
