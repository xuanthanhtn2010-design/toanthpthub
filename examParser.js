window.ExamParser = (function () {
  var TOPIC_KEYWORDS = [
    { topicId: '12-1-bai-1', groupId: 'toan-12-tap-1', keys: ['đồng biến', 'nghịch biến', 'cực trị', 'tiệm cận', 'giá trị lớn nhất', 'giá trị nhỏ nhất', 'đồ thị', 'hàm số'] },
    { topicId: '11-2-bai-21', groupId: 'toan-11-tap-2', keys: ['log', 'logarit', 'lôgarit', 'ln', 'lũy thừa', 'hàm mũ', 'mũ'] },
    { topicId: '12-2-bai-12', groupId: 'toan-12-tap-2', keys: ['nguyên hàm', 'tích phân', '\\int', 'diện tích hình phẳng', 'tròn xoay'] },
    { topicId: '10-2-bai-17', groupId: 'toan-10-tap-2', keys: ['tam thức', 'bất phương trình', 'tham số m', 'vi-ét'] },
    { topicId: '11-1-bai-6', groupId: 'toan-11-tap-1', keys: ['cấp số cộng', 'cấp số nhân', 'dãy số', 'công sai', 'công bội'] },
    { topicId: '12-1-bai-9', groupId: 'toan-12-tap-1', keys: ['mẫu số liệu', 'ghép nhóm', 'tứ phân vị', 'phương sai', 'độ lệch chuẩn', 'trung vị'] },
    { topicId: '11-2-bai-27', groupId: 'toan-11-tap-2', keys: ['khối chóp', 'lăng trụ', 'tứ diện', 'đa diện', 'thể tích'] },
    { topicId: '12-2-bai-14', groupId: 'toan-12-tap-2', keys: ['oxyz', 'vectơ pháp tuyến', 'vectơ chỉ phương', 'mặt phẳng (p)', 'mặt cầu', 'tọa độ trong không gian'] },
    { topicId: '10-2-bai-19', groupId: 'toan-10-tap-2', keys: ['oxy', 'elip', 'parabol', 'hypebol', 'đường tròn'] },
    { topicId: '10-2-bai-24', groupId: 'toan-10-tap-2', keys: ['hoán vị', 'chỉnh hợp', 'tổ hợp', 'cách chọn', 'quy tắc đếm'] },
    { topicId: '10-2-bai-25', groupId: 'toan-10-tap-2', keys: ['nhị thức newton', 'khai triển', 'hệ số của'] },
    { topicId: '12-2-bai-18', groupId: 'toan-12-tap-2', keys: ['xác suất', 'biến cố', 'xúc xắc', 'đồng xu', 'bayes'] }
  ];

  function detectTopic(text) {
    var lower = String(text || '').toLowerCase();
    for (var i = 0; i < TOPIC_KEYWORDS.length; i++) {
      var item = TOPIC_KEYWORDS[i];
      for (var j = 0; j < item.keys.length; j++) {
        if (lower.indexOf(item.keys[j]) !== -1) {
          return { topicId: item.topicId, groupId: item.groupId };
        }
      }
    }
    return { topicId: '12-1-bai-1', groupId: 'toan-12-tap-1' };
  }

  function parseAnswersText(answersText) {
    var map = {};
    if (!answersText || !answersText.trim()) return map;
    var trimmed = answersText.trim();

    // 1) Try JSON format
    if (trimmed.charAt(0) === '{' || trimmed.charAt(0) === '[') {
      try {
        var parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          parsed.forEach(function (item, idx) {
            var num = item.number || (idx + 1);
            map[num] = {
              answer: item.answer,
              explanation: item.explanation || ''
            };
          });
          return map;
        } else if (typeof parsed === 'object') {
          Object.keys(parsed).forEach(function (k) {
            var val = parsed[k];
            if (typeof val === 'object' && val !== null && 'answer' in val) {
              map[Number(k)] = val;
            } else {
              map[Number(k)] = { answer: val, explanation: '' };
            }
          });
          return map;
        }
      } catch (e) {
        // fallback to text parsing
      }
    }

    // 2) Line-by-line detailed format: "1. C - Lời giải..." or "Câu 1: C | ..." or "11. a:Đ, b:Đ, c:S, d:Đ"
    var lines = trimmed.split(/\r?\n/);
    var foundLineMatch = false;
    lines.forEach(function (line) {
      var m = line.match(/^(?:Câu|Bài)?\s*(\d+)\s*[:.\-)]\s*(.+)$/i);
      if (m) {
        var qNum = Number(m[1]);
        var rest = m[2].trim();

        // Check compact pairs on same line like "1.A 2.B 3.C"
        var multiPairs = rest.match(/\b\d+\s*[:.]\s*[A-D]\b/gi);
        if (multiPairs && multiPairs.length >= 1) {
          var fullLinePairs = line.match(/(\d+)\s*[:.\-)]\s*([A-D])\b/gi);
          if (fullLinePairs) {
            fullLinePairs.forEach(function (pair) {
              var pm = pair.match(/(\d+)\s*[:.\-)]\s*([A-D])/i);
              if (pm) {
                map[Number(pm[1])] = { answer: pm[2].toUpperCase(), explanation: '' };
                foundLineMatch = true;
              }
            });
            return;
          }
        }

        // Check True/False e.g. "a:Đ, b:Đ, c:S, d:Đ" or "ĐĐSĐ"
        var tfObj = parseTrueFalseAnswer(rest);
        if (tfObj) {
          var expPart = rest.split(/[-|]/).slice(1).join(' - ').trim();
          map[qNum] = { answer: tfObj, explanation: expPart };
          foundLineMatch = true;
          return;
        }

        // Check single MCQ + optional explanation
        var mcqMatch = rest.match(/^([A-D])(?:\s*[-|–:]\s*(.+))?$/i);
        if (mcqMatch) {
          map[qNum] = {
            answer: mcqMatch[1].toUpperCase(),
            explanation: (mcqMatch[2] || '').trim()
          };
          foundLineMatch = true;
          return;
        }

        // Short answer + optional explanation
        var parts = rest.split(/\s*[|–]\s*/);
        map[qNum] = {
          answer: parts[0].trim(),
          explanation: (parts[1] || '').trim()
        };
        foundLineMatch = true;
      }
    });

    // 3) Compact space-separated fallback: "1.A 2.B 3.C 4.D"
    if (!foundLineMatch) {
      var tokens = trimmed.match(/(\d+)\s*[:.\-)]\s*([A-D]|ĐĐSĐ|[ĐS]{4}|[^\s,;]+)/gi) || [];
      tokens.forEach(function (tok) {
        var pm = tok.match(/(\d+)\s*[:.\-)]\s*(.+)/);
        if (pm) {
          var qn = Number(pm[1]);
          var val = pm[2].trim();
          var tf = parseTrueFalseAnswer(val);
          map[qn] = {
            answer: tf || (/^[A-D]$/i.test(val) ? val.toUpperCase() : val),
            explanation: ''
          };
        }
      });
    }

    return map;
  }

  function parseTrueFalseAnswer(text) {
    var s = String(text || '').trim();
    // Pattern "ĐĐSĐ" or "TFTT"
    var compact = s.match(/^([ĐSTF]{4})\b/i);
    if (compact) {
      var chars = compact[1].toUpperCase().split('');
      return {
        a: chars[0] === 'Đ' || chars[0] === 'T',
        b: chars[1] === 'Đ' || chars[1] === 'T',
        c: chars[2] === 'Đ' || chars[2] === 'T',
        d: chars[3] === 'Đ' || chars[3] === 'T'
      };
    }
    // Pattern "a:Đ, b:S, c:Đ, d:Đ"
    if (/[a-d]\s*[:=]\s*[ĐSTF]/i.test(s)) {
      var res = { a: false, b: false, c: false, d: false };
      ['a', 'b', 'c', 'd'].forEach(function (k) {
        var rm = s.match(new RegExp(k + '\\s*[:=]\\s*([ĐSTF])', 'i'));
        if (rm) {
          var v = rm[1].toUpperCase();
          res[k] = (v === 'Đ' || v === 'T');
        }
      });
      return res;
    }
    return null;
  }

  function parseExam(examText, answersText) {
    var answerMap = parseAnswersText(answersText);
    var normalized = String(examText || '').replace(/\r\n/g, '\n').trim();
    if (!normalized) return [];

    // Split by "Câu N:" or "Bài N:" at line start
    var chunks = normalized.split(/(?=^(?:Câu|Bài)\s+\d+\s*[:.])/im).filter(function (c) {
      return c.trim().length > 0;
    });

    var questions = [];
    chunks.forEach(function (chunk, idx) {
      var lines = chunk.trim().split('\n');
      var headerMatch = lines[0].match(/^(?:Câu|Bài)\s+(\d+)\s*[:.]\s*(.*)$/i);
      var qNum = headerMatch ? Number(headerMatch[1]) : (idx + 1);
      var firstLineRest = headerMatch ? headerMatch[2].trim() : lines[0].trim();
      var bodyLines = [firstLineRest].concat(lines.slice(1)).join('\n').trim();

      var topicInfo = detectTopic(bodyLines);
      var ansEntry = answerMap[qNum] || {};

      // Check inline or multiline MCQ options A. B. C. D.
      var optionRegex = /(?:^|\n|\s)([A-D])\.\s+([\s\S]*?)(?=(?:\s+[A-D]\.\s+|\n[A-D]\.\s+|$))/g;
      var options = {};
      var firstOptIdx = bodyLines.search(/(?:^|\n|\s)A\.\s+/);

      // Try extracting A., B., C., D. cleanly
      var hasA = /(?:^|\n|\s)A\.\s+/.test(bodyLines);
      var hasB = /(?:^|\n|\s)B\.\s+/.test(bodyLines);
      var hasC = /(?:^|\n|\s)C\.\s+/.test(bodyLines);
      var hasD = /(?:^|\n|\s)D\.\s+/.test(bodyLines);

      if (hasA && hasB && hasC && hasD && firstOptIdx !== -1) {
        var stem = bodyLines.slice(0, firstOptIdx).trim();
        var optSection = bodyLines.slice(firstOptIdx);
        var match;
        while ((match = optionRegex.exec(optSection)) !== null) {
          options[match[1].toUpperCase()] = match[2].trim();
        }
        questions.push({
          id: 'pq_' + qNum + '_' + Date.now(),
          number: qNum,
          type: 'mcq',
          topicId: topicInfo.topicId,
          groupId: topicInfo.groupId,
          stem: stem,
          options: options,
          answer: typeof ansEntry.answer === 'string' ? ansEntry.answer.toUpperCase() : 'A',
          explanation: ansEntry.explanation || ''
        });
        return;
      }

      // Check True/False a) b) c) d)
      var hasTf = /(?:^|\n)a\)\s+/i.test(bodyLines) && /(?:^|\n)b\)\s+/i.test(bodyLines);
      if (hasTf) {
        var firstTfIdx = bodyLines.search(/(?:^|\n)a\)\s+/i);
        var tfStem = bodyLines.slice(0, firstTfIdx).trim();
        var tfSection = bodyLines.slice(firstTfIdx);
        var statements = {};
        ['a', 'b', 'c', 'd'].forEach(function (letter, lIdx) {
          var nextLetter = ['b', 'c', 'd', null][lIdx];
          var pat = nextLetter
            ? new RegExp('(?:^|\\n)' + letter + '\\)\\s+([\\s\\S]*?)(?=\\n' + nextLetter + '\\)\\s+)', 'i')
            : new RegExp('(?:^|\\n)' + letter + '\\)\\s+([\\s\\S]*)$', 'i');
          var sm = tfSection.match(pat);
          statements[letter] = sm ? sm[1].trim() : ('Mệnh đề ' + letter);
        });

        var tfAns = (ansEntry.answer && typeof ansEntry.answer === 'object')
          ? ansEntry.answer
          : { a: true, b: true, c: false, d: false };

        questions.push({
          id: 'pq_' + qNum + '_' + Date.now(),
          number: qNum,
          type: 'true_false',
          topicId: topicInfo.topicId,
          groupId: topicInfo.groupId,
          stem: tfStem,
          statements: statements,
          answer: tfAns,
          explanation: ansEntry.explanation || ''
        });
        return;
      }

      // Otherwise: Short Answer
      questions.push({
        id: 'pq_' + qNum + '_' + Date.now(),
        number: qNum,
        type: 'short_answer',
        topicId: topicInfo.topicId,
        groupId: topicInfo.groupId,
        stem: bodyLines,
        answer: ansEntry.answer != null ? String(ansEntry.answer) : '',
        explanation: ansEntry.explanation || ''
      });
    });

    return questions;
  }

  return {
    parseExam: parseExam,
    parseAnswersText: parseAnswersText,
    detectTopic: detectTopic
  };
})();
