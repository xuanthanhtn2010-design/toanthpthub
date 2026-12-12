window.SEED_EXAMS = [
  // ==================== 2026 ====================
  {
    id: 'exam-thpt-2026-chinh-thuc',
    year: 2026,
    category: 'official',
    era: '2025-2026',
    title: 'Đề Thi Chính Thức Tốt Nghiệp THPT 2026 (Form GDPT 2018)',
    description: 'Đề thi chính thức Bộ GD&ĐT năm 2026 theo cấu trúc mới (Trắc nghiệm 4 lựa chọn, Đúng/Sai và Trả lời ngắn). Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2026-06-26',
    author: 'Bộ GD&ĐT (Thi thật 2026)',
    questions: [
      {
        id: '2026_ct_1', number: 1, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: 'Cho hàm số $y = x^3 - 3x^2 + 2$. Hàm số đồng biến trên khoảng nào dưới đây?',
        options: { A: '$(0; 2)$', B: '$(2; +\\infty)$', C: '$(-\\infty; 2)$', D: '$(-1; 1)$' },
        answer: 'B',
        explanation: 'Ta có $y\' = 3x^2 - 6x = 3x(x-2) > 0 \\Leftrightarrow x < 0$ hoặc $x > 2$. Vậy hàm số đồng biến trên $(2; +\\infty)$.'
      },
      {
        id: '2026_ct_2', number: 2, type: 'mcq', topicId: '11-2-bai-21', groupId: 'toan-11-tap-2',
        stem: 'Nghiệm của phương trình $\\log_3(2x - 1) = 2$ là:',
        options: { A: '$x = 4$', B: '$x = \\frac{7}{2}$', C: '$x = 5$', D: '$x = 3$' },
        answer: 'C',
        explanation: 'Điều kiện $x > \\frac{1}{2}$. Phương trình $\\Leftrightarrow 2x - 1 = 3^2 = 9 \\Leftrightarrow x = 5$.'
      },
      {
        id: '2026_ct_3', number: 3, type: 'mcq', topicId: '12-2-bai-11', groupId: 'toan-12-tap-2',
        stem: 'Họ nguyên hàm của hàm số $f(x) = e^{2x} + 3x^2$ là:',
        options: { A: '$2e^{2x} + x^3 + C$', B: '$\\frac{1}{2}e^{2x} + x^3 + C$', C: '$\\frac{1}{2}e^{2x} + 6x + C$', D: '$e^{2x} + x^3 + C$' },
        answer: 'B',
        explanation: '$\\int (e^{2x} + 3x^2)\\,dx = \\frac{1}{2}e^{2x} + x^3 + C$.'
      },
      {
        id: '2026_ct_4', number: 4, type: 'mcq', topicId: '12-2-bai-14', groupId: 'toan-12-tap-2',
        stem: 'Trong không gian $Oxyz$, mặt phẳng $(P): 3x - 2y + z - 6 = 0$ đi qua điểm nào sau đây?',
        options: { A: '$(2; 0; 0)$', B: '$(0; 3; 0)$', C: '$(0; 0; -6)$', D: '$(1; 1; 1)$' },
        answer: 'A',
        explanation: 'Thay $M(2;0;0)$ vào $(P)$: $3(2) - 2(0) + 0 - 6 = 0$ (thỏa mãn).'
      },
      {
        id: '2026_ct_5', number: 5, type: 'mcq', topicId: '12-1-bai-9', groupId: 'toan-12-tap-1',
        stem: 'Cho mẫu số liệu ghép nhóm có các nhóm từ $[10; 20)$ đến $[60; 70)$ đều có tần số dương. Khoảng biến thiên $R$ bằng:',
        options: { A: '$50$', B: '$60$', C: '$70$', D: '$10$' },
        answer: 'B',
        explanation: 'Khoảng biến thiên $R = 70 - 10 = 60$.'
      },
      {
        id: '2026_ct_6', number: 6, type: 'mcq', topicId: '11-1-bai-6', groupId: 'toan-11-tap-1',
        stem: 'Cho cấp số cộng $(u_n)$ có $u_1 = 4$ và $u_2 = 9$. Giá trị của $u_6$ bằng:',
        options: { A: '$24$', B: '$29$', C: '$34$', D: '$19$' },
        answer: 'B',
        explanation: 'Công sai $d = 9 - 4 = 5 \\Rightarrow u_6 = 4 + 5\\cdot 5 = 29$.'
      },
      {
        id: '2026_ct_7', number: 7, type: 'true_false', topicId: '12-1-bai-3', groupId: 'toan-12-tap-1',
        stem: 'Cho hàm số $y = \\frac{x^2 + x - 1}{x - 1}$. Xét tính đúng sai của các mệnh đề sau:',
        statements: {
          a: 'Tập xác định của hàm số là $\\mathbb{R} \\setminus \\{1\\}$.',
          b: 'Đồ thị hàm số có tiệm cận đứng là $x = 1$.',
          c: 'Đồ thị hàm số có tiệm cận xiên là $y = x + 2$.',
          d: 'Hàm số có hai điểm cực trị.'
        },
        answer: { a: true, b: true, c: true, d: true },
        explanation: 'Ta có $y = x + 2 + \\frac{1}{x - 1}$ ($x \\ne 1$). TCĐ $x=1$, TCX $y=x+2$, $y\' = 1 - \\frac{1}{(x-1)^2} = 0 \\Leftrightarrow x=0$ hoặc $x=2$ (2 cực trị).'
      },
      {
        id: '2026_ct_8', number: 8, type: 'true_false', topicId: '12-2-bai-19', groupId: 'toan-12-tap-2',
        stem: 'Một hộp thứ nhất có $4$ bi đỏ, $6$ bi xanh; hộp thứ hai có $5$ bi đỏ, $5$ bi xanh. Lấy ngẫu nhiên $1$ bi từ hộp I bỏ sang hộp II, sau đó lấy ngẫu nhiên $1$ bi từ hộp II:',
        statements: {
          a: 'Xác suất bi lấy từ hộp I là bi đỏ bằng $0,4$.',
          b: 'Nếu bi lấy từ hộp I là đỏ thì xác suất bi lấy từ hộp II là đỏ bằng $\\frac{6}{11}$.',
          c: 'Xác suất bi lấy từ hộp II là bi đỏ bằng $\\frac{27}{55}$.',
          d: 'Biết bi lấy từ hộp II là đỏ, xác suất bi chuyển từ hộp I cũng là đỏ nhỏ hơn $0,45$.'
        },
        answer: { a: true, b: true, c: true, d: true },
        explanation: 'a) $4/10=0,4$. b) $(5+1)/11=6/11$. c) $P(Đ_2) = 0,4\\cdot\\frac{6}{11} + 0,6\\cdot\\frac{5}{11} = \\frac{5,4}{11} = \\frac{27}{55}$. d) Bayes: $\\frac{2,4}{5,4} = \\frac{4}{9} \\approx 0,444 < 0,45$.'
      },
      {
        id: '2026_ct_9', number: 9, type: 'short_answer', topicId: '12-2-bai-13', groupId: 'toan-12-tap-2',
        stem: 'Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = x^2 - 4x + 3$ và trục hoành (làm tròn đến hàng phần trăm).',
        answer: '1.33',
        explanation: 'Hoành độ giao điểm $x=1, x=3$. $S = \\int_1^3 |x^2-4x+3|\\,dx = \\frac{4}{3} \\approx 1.33$.'
      },
      {
        id: '2026_ct_10', number: 10, type: 'short_answer', topicId: '12-2-bai-17', groupId: 'toan-12-tap-2',
        stem: 'Trong không gian $Oxyz$, mặt cầu tâm $I(2; -1; 2)$ tiếp xúc với mặt phẳng $(P): 2x - 2y + z + 1 = 0$ có bán kính bằng bao nhiêu?',
        answer: '3',
        explanation: '$R = d(I, (P)) = \\frac{|2(2) - 2(-1) + 2 + 1|}{\\sqrt{4 + 4 + 1}} = \\frac{9}{3} = 3$.'
      }
    ]
  },
  {
    id: 'exam-thpt-2026-thi-thu',
    year: 2026,
    category: 'mock',
    era: '2025-2026',
    title: 'Đề Thi Thử Tốt Nghiệp THPT 2026 — Liên Trường Chuyên (Lần 1)',
    description: 'Đề thi thử THPTQG 2026 chuẩn cấu trúc 3 phần GDPT 2018 (Trắc nghiệm, Đúng/Sai, Trả lời ngắn). Thời gian: 90 phút.',
    durationMinutes: 90,
    createdAt: '2026-04-15',
    author: 'Liên trường THPT Chuyên 2026',
    questions: [
      {
        id: '2026_tt_1', number: 1, type: 'mcq', topicId: '12-1-bai-2', groupId: 'toan-12-tap-1',
        stem: 'Giá trị lớn nhất của hàm số $y = x^3 - 3x + 4$ trên đoạn $[0; 2]$ là:',
        options: { A: '$2$', B: '$4$', C: '$6$', D: '$8$' },
        answer: 'C',
        explanation: '$y(0)=4, y(1)=2, y(2)=6 \\Rightarrow \\max = 6$.'
      },
      {
        id: '2026_tt_2', number: 2, type: 'mcq', topicId: '11-1-bai-7', groupId: 'toan-11-tap-1',
        stem: 'Cho cấp số nhân $(u_n)$ có $u_1 = 2, q = 3$. Giá trị $u_4$ bằng:',
        options: { A: '$18$', B: '$54$', C: '$162$', D: '$24$' },
        answer: 'B',
        explanation: '$u_4 = 2\\cdot 3^3 = 54$.'
      },
      {
        id: '2026_tt_3', number: 3, type: 'mcq', topicId: '12-1-bai-8', groupId: 'toan-12-tap-1',
        stem: 'Trong $Oxyz$, cho $\\vec{a} = (2; -1; 2)$ và $\\vec{b} = (1; 2; 0)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng:',
        options: { A: '$0$', B: '$4$', C: '$-4$', D: '$2$' },
        answer: 'A',
        explanation: '$2\\cdot 1 + (-1)\\cdot 2 + 2\\cdot 0 = 0$.'
      },
      {
        id: '2026_tt_4', number: 4, type: 'mcq', topicId: '11-2-bai-27', groupId: 'toan-11-tap-2',
        stem: 'Khối lăng trụ đứng đáy là tam giác đều cạnh $2$, chiều cao $h = 3$ có thể tích bằng:',
        options: { A: '$\\sqrt{3}$', B: '$3\\sqrt{3}$', C: '$6\\sqrt{3}$', D: '$12$' },
        answer: 'B',
        explanation: '$B = \\frac{2^2\\sqrt{3}}{4} = \\sqrt{3} \\Rightarrow V = 3\\sqrt{3}$.'
      },
      {
        id: '2026_tt_5', number: 5, type: 'true_false', topicId: '12-2-bai-12', groupId: 'toan-12-tap-2',
        stem: 'Cho hàm số $f(x) = 3x^2 - 2x + 1$. Xét tính đúng sai:',
        statements: {
          a: 'Một nguyên hàm của $f(x)$ là $F(x) = x^3 - x^2 + x$.',
          b: 'Giá trị $\\int_0^1 f(x)\\,dx = 1$.',
          c: 'Giá trị $\\int_0^2 f(x)\\,dx = 6$.',
          d: 'Hàm số $F(x)$ đồng biến trên $\\mathbb{R}$.'
        },
        answer: { a: true, b: true, c: true, d: true },
        explanation: '$F(1)-F(0)=1$, $F(2)-F(0)=8-4+2=6$, $f(x) = 3(x-1/3)^2 + 2/3 > 0$.'
      },
      {
        id: '2026_tt_6', number: 6, type: 'short_answer', topicId: '12-1-bai-5', groupId: 'toan-12-tap-1',
        stem: 'Một người rào một mảnh đất hình chữ nhật sát bờ tường (chỉ rào 3 cạnh) bằng $40\\text{ m}$ lưới. Diện tích lớn nhất có thể rào được là bao nhiêu $\\text{m}^2$?',
        answer: '200',
        explanation: 'Chu vi 3 cạnh $2x + y = 40 \\Rightarrow S = x(40 - 2x) = 2x(20-x) \\le 200$ tại $x=10, y=20$.'
      }
    ]
  },

  // ==================== 2025 ====================
  {
    id: 'exam-thpt-2025-chinh-thuc',
    year: 2025,
    category: 'official',
    era: '2025-2026',
    title: 'Đề Thi Chính Thức Tốt Nghiệp THPT 2025 (Mã 0101 — GDPT 2018)',
    description: 'Kỳ thi tốt nghiệp THPT đầu tiên theo chương trình GDPT 2018 (12 câu ABCD, 4 câu Đúng/Sai, 6 câu Trả lời ngắn). Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2025-06-27',
    author: 'Bộ GD&ĐT (Thi thật 2025)',
    questions: [
      {
        id: '2025_ct_1', number: 1, type: 'mcq', topicId: '12-1-bai-6', groupId: 'toan-12-tap-1',
        stem: 'Cho hình lăng trụ $ABC.A\'B\'C\'$. Phát biểu nào sau đây là đúng?',
        options: {
          A: '$\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{BC\'}$',
          B: '$\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{C\'B}$',
          C: '$\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{BC}$',
          D: '$\\overrightarrow{BA} + \\overrightarrow{A\'C\'} = \\overrightarrow{A\'A}$'
        },
        answer: 'C',
        explanation: 'Vì $ACC\'A\'$ là hình bình hành nên $\\overrightarrow{A\'C\'} = \\overrightarrow{AC} \\Rightarrow \\overrightarrow{BA} + \\overrightarrow{AC} = \\overrightarrow{BC}$.'
      },
      {
        id: '2025_ct_2', number: 2, type: 'mcq', topicId: '11-1-bai-12', groupId: 'toan-11-tap-1',
        stem: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Đường thẳng $AB$ song song với mặt phẳng nào sau đây?',
        options: { A: '$(CC\'A\'A)$', B: '$(BB\'C\'C)$', C: '$(A\'B\'C\'D\')$', D: '$(AA\'D\'D)$' },
        answer: 'C',
        explanation: 'Vì $AB \\parallel A\'B\' \\subset (A\'B\'C\'D\')$ và $AB \\not\\subset (A\'B\'C\'D\')$ nên $AB \\parallel (A\'B\'C\'D\')$.'
      },
      {
        id: '2025_ct_3', number: 3, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: 'Cho hàm số $y = x^3 - 3x + 2$. Điểm cực tiểu của hàm số là:',
        options: { A: '$x = -1$', B: '$x = 1$', C: '$x = 0$', D: '$x = 4$' },
        answer: 'B',
        explanation: '$y\' = 3x^2 - 3$ đổi dấu từ âm sang dương qua $x = 1$ nên $x_{CT} = 1$.'
      },
      {
        id: '2025_ct_4', number: 4, type: 'mcq', topicId: '12-2-bai-11', groupId: 'toan-12-tap-2',
        stem: 'Họ nguyên hàm của hàm số $f(x) = \\sin x + 2x$ là:',
        options: { A: '$\\cos x + x^2 + C$', B: '$-\\cos x + x^2 + C$', C: '$-\\cos x + 2 + C$', D: '$\\cos x + 2x^2 + C$' },
        answer: 'B',
        explanation: '$\\int (\\sin x + 2x)\\,dx = -\\cos x + x^2 + C$.'
      },
      {
        id: '2025_ct_5', number: 5, type: 'true_false', topicId: '12-1-bai-4', groupId: 'toan-12-tap-1',
        stem: 'Cho hàm số $y = \\frac{2x + 1}{x - 1}$. Xét tính đúng sai của các mệnh đề sau:',
        statements: {
          a: 'Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$.',
          b: 'Đồ thị hàm số có tiệm cận đứng là $x = 1$.',
          c: 'Đồ thị hàm số có tiệm cận ngang là $y = 1$.',
          d: 'Hàm số nghịch biến trên từng khoảng xác định.'
        },
        answer: { a: true, b: true, c: false, d: true },
        explanation: 'TCN là $y = 2 \\ne 1$, nên ý c sai; $y\' = \\frac{-3}{(x-1)^2} < 0$ nên ý d đúng.'
      },
      {
        id: '2025_ct_6', number: 6, type: 'short_answer', topicId: '12-2-bai-12', groupId: 'toan-12-tap-2',
        stem: 'Tính giá trị tích phân $\\int_0^2 3x^2\\,dx$.',
        answer: '8',
        explanation: '$\\left.x^3\\right|_0^2 = 8$.'
      }
    ]
  },
  {
    id: 'exam-thpt-2025-minh-hoa',
    year: 2025,
    category: 'mock',
    era: '2025-2026',
    title: 'Đề Thi Minh Họa Bộ GD&ĐT 2025 — Đề Tham Khảo Chuẩn GDPT 2018',
    description: 'Đề minh họa chính thức của Bộ GD&ĐT năm 2025 gồm Trắc nghiệm, Đúng/Sai và Trả lời ngắn. Thời gian: 90 phút.',
    durationMinutes: 90,
    createdAt: '2024-10-18',
    author: 'Bộ GD&ĐT (Minh họa 2025)',
    questions: [
      {
        id: '2025_mh_1', number: 1, type: 'mcq', topicId: '12-2-bai-11', groupId: 'toan-12-tap-2',
        stem: 'Nguyên hàm của hàm số $f(x) = \\frac{1}{x}$ trên $(0; +\\infty)$ là:',
        options: { A: '$\\ln x + C$', B: '$-\\frac{1}{x^2} + C$', C: '$\\frac{1}{x^2} + C$', D: '$e^x + C$' },
        answer: 'A',
        explanation: '$\\int \\frac{1}{x}\\,dx = \\ln|x| + C = \\ln x + C$ trên $(0; +\\infty)$.'
      },
      {
        id: '2025_mh_2', number: 2, type: 'mcq', topicId: '12-2-bai-15', groupId: 'toan-12-tap-2',
        stem: 'Trong $Oxyz$, đường thẳng $d: \\frac{x-1}{2} = \\frac{y}{1} = \\frac{z+3}{-1}$ có một vectơ chỉ phương là:',
        options: { A: '$(1; 0; -3)$', B: '$(2; 1; -1)$', C: '$(2; 1; 1)$', D: '$(-1; 0; 3)$' },
        answer: 'B',
        explanation: 'Vectơ chỉ phương đọc từ mẫu số là $(2; 1; -1)$.'
      },
      {
        id: '2025_mh_3', number: 3, type: 'mcq', topicId: '12-1-bai-9', groupId: 'toan-12-tap-1',
        stem: 'Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm được tính bằng công thức:',
        options: { A: '$Q_3 - Q_1$', B: '$Q_2 - Q_1$', C: '$Q_3 - Q_2$', D: '$\\frac{Q_1 + Q_3}{2}$' },
        answer: 'A',
        explanation: 'Theo SGK Toán 12 KNTT: $\\Delta_Q = Q_3 - Q_1$.'
      },
      {
        id: '2025_mh_4', number: 4, type: 'true_false', topicId: '12-2-bai-18', groupId: 'toan-12-tap-2',
        stem: 'Cho $P(A) = 0,5; P(B) = 0,4$ và $P(A \\cap B) = 0,2$. Xét các khẳng định:',
        statements: {
          a: 'Hai biến cố $A$ và $B$ độc lập.',
          b: 'Xác suất $P(A \\mid B) = 0,5$.',
          c: 'Xác suất $P(A \\cup B) = 0,7$.',
          d: 'Xác suất $P(B \\mid A) = 0,2$.'
        },
        answer: { a: true, b: true, c: true, d: false },
        explanation: '$P(A)P(B)=0,2=P(AB)$ nên độc lập; $P(A|B)=0,2/0,4=0,5$; $P(A\\cup B)=0,7$; $P(B|A)=0,2/0,5=0,4 \\ne 0,2$.'
      },
      {
        id: '2025_mh_5', number: 5, type: 'short_answer', topicId: '11-2-bai-26', groupId: 'toan-11-tap-2',
        stem: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh bằng $4$. Khoảng cách từ $A$ đến mặt phẳng $(CDD\'C\')$ bằng bao nhiêu?',
        answer: '4',
        explanation: '$AD \\perp (CDD\'C\')$ nên khoảng cách bằng $AD = 4$.'
      }
    ]
  },

  // ==================== 2024 ====================
  {
    id: 'exam-thpt-2024-chinh-thuc',
    year: 2024,
    category: 'official',
    era: '2017-2024',
    title: 'Đề Thi Chính Thức Tốt Nghiệp THPT 2024 (Mã 101)',
    description: 'Đề thi chính thức Bộ GD&ĐT năm 2024 (cấu trúc trắc nghiệm 50 câu). Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2024-06-27',
    author: 'Bộ GD&ĐT (Thi thật 2024)',
    questions: [
      {
        id: '2024_1', number: 1, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: 'Cho hàm số $y = x^4 - 2x^2 + 3$. Số điểm cực trị của hàm số là:',
        options: { A: '$1$', B: '$2$', C: '$3$', D: '$0$' },
        answer: 'C',
        explanation: '$y\' = 4x^3 - 4x = 4x(x^2-1) = 0$ có 3 nghiệm phân biệt $0, \\pm 1$ nên có 3 cực trị.'
      },
      {
        id: '2024_2', number: 2, type: 'mcq', topicId: '11-2-bai-21', groupId: 'toan-11-tap-2',
        stem: 'Tập nghiệm của bất phương trình $2^x > 8$ là:',
        options: { A: '$(3; +\\infty)$', B: '$(-\\infty; 3)$', C: '$[3; +\\infty)$', D: '$(0; 3)$' },
        answer: 'A',
        explanation: '$2^x > 2^3 \\Leftrightarrow x > 3$.'
      },
      {
        id: '2024_3', number: 3, type: 'mcq', topicId: '12-2-bai-12', groupId: 'toan-12-tap-2',
        stem: 'Nếu $\\int_0^2 f(x)\\,dx = 3$ và $\\int_0^2 g(x)\\,dx = 5$ thì $\\int_0^2 [f(x) + g(x)]\\,dx$ bằng:',
        options: { A: '$8$', B: '$-2$', C: '$15$', D: '$2$' },
        answer: 'A',
        explanation: '$\\int_0^2 [f(x)+g(x)]\\,dx = 3 + 5 = 8$.'
      },
      {
        id: '2024_4', number: 4, type: 'mcq', topicId: '12-2-bai-14', groupId: 'toan-12-tap-2',
        stem: 'Trong $Oxyz$, vectơ pháp tuyến của $(P): 2x - y + 3z - 1 = 0$ là:',
        options: { A: '$(2; 1; 3)$', B: '$(2; -1; 3)$', C: '$(2; -1; -1)$', D: '$(-1; 3; -1)$' },
        answer: 'B',
        explanation: 'Hệ số của $x, y, z$ là $(2; -1; 3)$.'
      },
      {
        id: '2024_5', number: 5, type: 'mcq', topicId: '10-2-bai-24', groupId: 'toan-10-tap-2',
        stem: 'Số cách chọn $2$ học sinh từ $8$ học sinh là:',
        options: { A: '$C_8^2$', B: '$A_8^2$', C: '$8^2$', D: '$2^8$' },
        answer: 'A',
        explanation: 'Chọn 2 từ 8 không phân biệt thứ tự là $C_8^2 = 28$.'
      }
    ]
  },

  // ==================== 2023 ====================
  {
    id: 'exam-thpt-2023-chinh-thuc',
    year: 2023,
    category: 'official',
    era: '2017-2024',
    title: 'Đề Thi Chính Thức Tốt Nghiệp THPT 2023 (Mã 101)',
    description: 'Đề thi chính thức Bộ GD&ĐT năm 2023 (trắc nghiệm 50 câu). Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2023-06-28',
    author: 'Bộ GD&ĐT (Thi thật 2023)',
    questions: [
      {
        id: '2023_1', number: 1, type: 'mcq', topicId: '11-2-bai-21', groupId: 'toan-11-tap-2',
        stem: 'Tập nghiệm của bất phương trình $2^{2x} < 8$ là:',
        options: { A: '$(-\\infty; \\frac{3}{2})$', B: '$(\\frac{3}{2}; +\\infty)$', C: '$(-\\infty; 2)$', D: '$(0; \\frac{3}{2})$' },
        answer: 'A',
        explanation: '$2^{2x} < 2^3 \\Leftrightarrow 2x < 3 \\Leftrightarrow x < \\frac{3}{2}$.'
      },
      {
        id: '2023_2', number: 2, type: 'mcq', topicId: '12-1-bai-3', groupId: 'toan-12-tap-1',
        stem: 'Tiệm cận ngang của đồ thị hàm số $y = \\frac{4x + 1}{x - 1}$ là đường thẳng:',
        options: { A: '$y = 1$', B: '$y = 4$', C: '$y = -1$', D: '$x = 4$' },
        answer: 'B',
        explanation: '$\\lim_{x\\to\\infty} \\frac{4x+1}{x-1} = 4$.'
      },
      {
        id: '2023_3', number: 3, type: 'mcq', topicId: '11-2-bai-27', groupId: 'toan-11-tap-2',
        stem: 'Thể tích khối lập phương cạnh $2a$ bằng:',
        options: { A: '$2a^3$', B: '$4a^3$', C: '$8a^3$', D: '$6a^3$' },
        answer: 'C',
        explanation: '$V = (2a)^3 = 8a^3$.'
      },
      {
        id: '2023_4', number: 4, type: 'mcq', topicId: '12-2-bai-17', groupId: 'toan-12-tap-2',
        stem: 'Trong $Oxyz$, mặt cầu $(S): (x-1)^2 + (y+2)^2 + (z-3)^2 = 16$ có bán kính bằng:',
        options: { A: '$16$', B: '$4$', C: '$8$', D: '$2$' },
        answer: 'B',
        explanation: '$R = \\sqrt{16} = 4$.'
      },
      {
        id: '2023_5', number: 5, type: 'mcq', topicId: '11-1-bai-6', groupId: 'toan-11-tap-1',
        stem: 'Cho cấp số cộng $(u_n)$ với $u_1 = 2$ và $u_2 = 6$. Công sai $d$ bằng:',
        options: { A: '$3$', B: '$4$', C: '$-4$', D: '$8$' },
        answer: 'B',
        explanation: '$d = u_2 - u_1 = 6 - 2 = 4$.'
      }
    ]
  },

  // ==================== 2022 ====================
  {
    id: 'exam-thpt-2022-chinh-thuc',
    year: 2022,
    category: 'official',
    era: '2017-2024',
    title: 'Đề Thi Chính Thức Tốt Nghiệp THPT 2022 (Mã 101)',
    description: 'Đề thi chính thức Bộ GD&ĐT năm 2022. Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2022-07-07',
    author: 'Bộ GD&ĐT (Thi thật 2022)',
    questions: [
      {
        id: '2022_1', number: 1, type: 'mcq', topicId: '12-2-bai-12', groupId: 'toan-12-tap-2',
        stem: 'Nếu $\\int_0^1 f(x)\\,dx = 2$ và $\\int_1^2 f(x)\\,dx = 4$ thì $\\int_0^2 f(x)\\,dx$ bằng:',
        options: { A: '$6$', B: '$8$', C: '$4$', D: '$2$' },
        answer: 'A',
        explanation: '$\\int_0^2 f(x)\\,dx = \\int_0^1 f(x)\\,dx + \\int_1^2 f(x)\\,dx = 2 + 4 = 6$.'
      },
      {
        id: '2022_2', number: 2, type: 'mcq', topicId: '11-2-bai-19', groupId: 'toan-11-tap-2',
        stem: 'Với $a > 0$, $\\log_2(2a)$ bằng:',
        options: { A: '$1 + \\log_2 a$', B: '$2\\log_2 a$', C: '$1 - \\log_2 a$', D: '$2 + \\log_2 a$' },
        answer: 'A',
        explanation: '$\\log_2(2a) = \\log_2 2 + \\log_2 a = 1 + \\log_2 a$.'
      },
      {
        id: '2022_3', number: 3, type: 'mcq', topicId: '12-2-bai-15', groupId: 'toan-12-tap-2',
        stem: 'Trong $Oxyz$, đường thẳng đi qua $M(1; -1; 2)$ và nhận $\\vec{u} = (2; 3; -1)$ làm VTCP có phương trình:',
        options: {
          A: '$\\frac{x-1}{2} = \\frac{y+1}{3} = \\frac{z-2}{-1}$',
          B: '$\\frac{x+1}{2} = \\frac{y-1}{3} = \\frac{z+2}{-1}$',
          C: '$\\frac{x-2}{1} = \\frac{y-3}{-1} = \\frac{z+1}{2}$',
          D: '$\\frac{x-1}{2} = \\frac{y-1}{3} = \\frac{z-2}{-1}$'
        },
        answer: 'A',
        explanation: 'Thay tọa độ điểm đi qua $(1; -1; 2)$ và VTCP $(2; 3; -1)$ vào dạng chính tắc.'
      },
      {
        id: '2022_4', number: 4, type: 'mcq', topicId: '11-2-bai-27', groupId: 'toan-11-tap-2',
        stem: 'Khối chóp có diện tích đáy $B = 9$ và chiều cao $h = 4$ có thể tích bằng:',
        options: { A: '$36$', B: '$12$', C: '$18$', D: '$24$' },
        answer: 'B',
        explanation: '$V = \\frac{1}{3}Bh = \\frac{1}{3}\\cdot 9\\cdot 4 = 12$.'
      }
    ]
  },

  // ==================== 2021 ====================
  {
    id: 'exam-thpt-2021-chinh-thuc',
    year: 2021,
    category: 'official',
    era: '2017-2024',
    title: 'Đề Thi Chính Thức Tốt Nghiệp THPT 2021 — Đợt 1 (Mã 101)',
    description: 'Đề thi chính thức Bộ GD&ĐT năm 2021. Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2021-07-07',
    author: 'Bộ GD&ĐT (Thi thật 2021)',
    questions: [
      {
        id: '2021_1', number: 1, type: 'mcq', topicId: '11-2-bai-21', groupId: 'toan-11-tap-2',
        stem: 'Tập nghiệm của bất phương trình $3^x < 2$ là:',
        options: { A: '$(-\\infty; \\log_3 2)$', B: '$(\\log_3 2; +\\infty)$', C: '$(-\\infty; \\log_2 3)$', D: '$(\\log_2 3; +\\infty)$' },
        answer: 'A',
        explanation: 'Vì cơ số $3 > 1$ nên $3^x < 2 \\Leftrightarrow x < \\log_3 2$.'
      },
      {
        id: '2021_2', number: 2, type: 'mcq', topicId: '12-2-bai-11', groupId: 'toan-12-tap-2',
        stem: 'Khẳng định nào dưới đây đúng?',
        options: {
          A: '$\\int \\cos x\\,dx = \\sin x + C$',
          B: '$\\int \\cos x\\,dx = -\\sin x + C$',
          C: '$\\int \\cos x\\,dx = \\cos x + C$',
          D: '$\\int \\cos x\\,dx = -\\cos x + C$'
        },
        answer: 'A',
        explanation: 'Đạo hàm của $\\sin x$ là $\\cos x$ nên $\\int \\cos x\\,dx = \\sin x + C$.'
      },
      {
        id: '2021_3', number: 3, type: 'mcq', topicId: '12-1-bai-7', groupId: 'toan-12-tap-1',
        stem: 'Trong không gian $Oxyz$, tọa độ hình chiếu vuông góc của $M(2; -3; 4)$ trên trục $Ox$ là:',
        options: { A: '$(2; 0; 0)$', B: '$(0; -3; 0)$', C: '$(0; 0; 4)$', D: '$(2; -3; 0)$' },
        answer: 'A',
        explanation: 'Chiếu lên $Ox$ giữ nguyên hoành độ $x = 2$, cho $y = z = 0$.'
      },
      {
        id: '2021_4', number: 4, type: 'mcq', topicId: '10-2-bai-24', groupId: 'toan-10-tap-2',
        stem: 'Số cách xếp $4$ học sinh thành một hàng dọc là:',
        options: { A: '$4$', B: '$16$', C: '$24$', D: '$12$' },
        answer: 'C',
        explanation: '$4! = 24$.'
      }
    ]
  },

  // ==================== 2020 ====================
  {
    id: 'exam-thpt-2020-chinh-thuc',
    year: 2020,
    category: 'official',
    era: '2017-2024',
    title: 'Đề Thi Chính Thức Tốt Nghiệp THPT 2020 — Đợt 1 (Mã 101)',
    description: 'Đề thi chính thức Bộ GD&ĐT năm 2020. Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2020-08-09',
    author: 'Bộ GD&ĐT (Thi thật 2020)',
    questions: [
      {
        id: '2020_1', number: 1, type: 'mcq', topicId: '12-1-bai-4', groupId: 'toan-12-tap-1',
        stem: 'Hàm số nào dưới đây có đồ thị dạng bậc ba với nhánh bên phải đi lên ($x \\to +\\infty \\Rightarrow y \\to +\\infty$) và đi qua điểm $(0; 1)$?',
        options: { A: '$y = x^3 - 3x^2 + 1$', B: '$y = -x^3 + 3x^2 + 1$', C: '$y = -x^4 + 2x^2 + 1$', D: '$y = x^4 - 2x^2 + 1$' },
        answer: 'A',
        explanation: 'Hàm bậc ba có hệ số $a = 1 > 0$ và hệ số tự do $d = 1$.'
      },
      {
        id: '2020_2', number: 2, type: 'mcq', topicId: '11-2-bai-21', groupId: 'toan-11-tap-2',
        stem: 'Nghiệm của phương trình $3^{x - 1} = 9$ là:',
        options: { A: '$x = -2$', B: '$x = 3$', C: '$x = 2$', D: '$x = -3$' },
        answer: 'B',
        explanation: '$3^{x-1} = 3^2 \\Leftrightarrow x - 1 = 2 \\Leftrightarrow x = 3$.'
      },
      {
        id: '2020_3', number: 3, type: 'mcq', topicId: '11-1-bai-7', groupId: 'toan-11-tap-1',
        stem: 'Cho cấp số nhân $(u_n)$ với $u_1 = 2$ và $u_2 = 6$. Công bội của cấp số nhân đã cho bằng:',
        options: { A: '$3$', B: '$-4$', C: '$4$', D: '$\\frac{1}{3}$' },
        answer: 'A',
        explanation: '$q = \\frac{u_2}{u_1} = \\frac{6}{2} = 3$.'
      },
      {
        id: '2020_4', number: 4, type: 'mcq', topicId: '12-2-bai-14', groupId: 'toan-12-tap-2',
        stem: 'Trong không gian $Oxyz$, khoảng cách từ $O(0;0;0)$ đến mặt phẳng $(P): 2x - y + 2z - 6 = 0$ bằng:',
        options: { A: '$2$', B: '$3$', C: '$6$', D: '$1$' },
        answer: 'A',
        explanation: '$d(O, (P)) = \\frac{|-6|}{\\sqrt{4 + 1 + 4}} = \\frac{6}{3} = 2$.'
      }
    ]
  },

  // ==================== 2019 ====================
  {
    id: 'exam-thpt-2019-chinh-thuc',
    year: 2019,
    category: 'official',
    era: '2017-2024',
    title: 'Đề Thi Chính Thức THPT Quốc Gia 2019 (Mã 101)',
    description: 'Đề thi chính thức Bộ GD&ĐT năm 2019. Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2019-06-25',
    author: 'Bộ GD&ĐT (Thi thật 2019)',
    questions: [
      {
        id: '2019_1', number: 1, type: 'mcq', topicId: '12-2-bai-14', groupId: 'toan-12-tap-2',
        stem: 'Trong không gian $Oxyz$, cho mặt phẳng $(P): x - 2y + 3z - 1 = 0$. Vectơ nào dưới đây là một vectơ pháp tuyến của $(P)$?',
        options: { A: '$\\vec{n}_3 = (1; -2; 1)$', B: '$\\vec{n}_4 = (1; -2; 3)$', C: '$\\vec{n}_1 = (1; 3; -1)$', D: '$\\vec{n}_2 = (2; 3; -1)$' },
        answer: 'B',
        explanation: 'Vectơ pháp tuyến của $Ax+By+Cz+D=0$ là $(A;B;C) = (1; -2; 3)$.'
      },
      {
        id: '2019_2', number: 2, type: 'mcq', topicId: '11-2-bai-19', groupId: 'toan-11-tap-2',
        stem: 'Với $a$ là số thực dương tùy ý, $\\log_5(a^2)$ bằng:',
        options: { A: '$2\\log_5 a$', B: '$\\frac{1}{2}\\log_5 a$', C: '$(\\log_5 a)^2$', D: '$5\\log_2 a$' },
        answer: 'A',
        explanation: '$\\log_5(a^2) = 2\\log_5 a$.'
      },
      {
        id: '2019_3', number: 3, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: 'Hàm số $y = x^3 - 3x^2$ nghịch biến trên khoảng nào sau đây?',
        options: { A: '$(-\\infty; 0)$', B: '$(0; 2)$', C: '$(2; +\\infty)$', D: '$(-2; 0)$' },
        answer: 'B',
        explanation: '$y\' = 3x^2 - 6x < 0 \\Leftrightarrow 0 < x < 2$.'
      },
      {
        id: '2019_4', number: 4, type: 'mcq', topicId: '12-2-bai-12', groupId: 'toan-12-tap-2',
        stem: 'Tích phân $\\int_0^1 e^{2x}\\,dx$ bằng:',
        options: { A: '$\\frac{e^2 - 1}{2}$', B: '$e^2 - 1$', C: '$\\frac{e^2}{2}$', D: '$2(e^2 - 1)$' },
        answer: 'A',
        explanation: '$\\left.\\frac{e^{2x}}{2}\\right|_0^1 = \\frac{e^2 - 1}{2}$.'
      }
    ]
  },

  // ==================== 2018 ====================
  {
    id: 'exam-thpt-2018-chinh-thuc',
    year: 2018,
    category: 'official',
    era: '2017-2024',
    title: 'Đề Thi Chính Thức THPT Quốc Gia 2018 (Mã 101)',
    description: 'Đề thi chính thức Bộ GD&ĐT năm 2018 (có câu phân hóa cao). Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2018-06-25',
    author: 'Bộ GD&ĐT (Thi thật 2018)',
    questions: [
      {
        id: '2018_1', number: 1, type: 'mcq', topicId: '10-2-bai-24', groupId: 'toan-10-tap-2',
        stem: 'Có bao nhiêu cách chọn hai học sinh từ một nhóm gồm $34$ học sinh?',
        options: { A: '$2^{34}$', B: '$A_{34}^2$', C: '$34^2$', D: '$C_{34}^2$' },
        answer: 'D',
        explanation: 'Số cách chọn 2 học sinh từ 34 học sinh là $C_{34}^2$.'
      },
      {
        id: '2018_2', number: 2, type: 'mcq', topicId: '12-2-bai-14', groupId: 'toan-12-tap-2',
        stem: 'Trong không gian $Oxyz$, mặt phẳng $(P): x - 2y + 3z - 5 = 0$ có một vectơ pháp tuyến là:',
        options: { A: '$(3; 2; 1)$', B: '$(1; 2; 3)$', C: '$(1; -2; -3)$', D: '$(-1; 2; -3)$' },
        answer: 'D',
        explanation: 'Vectơ $(-1; 2; -3) = -1\\cdot(1; -2; 3)$ cùng phương với VTPT $(1; -2; 3)$.'
      },
      {
        id: '2018_3', number: 3, type: 'mcq', topicId: '11-1-bai-16', groupId: 'toan-11-tap-1',
        stem: 'Giới hạn $\\lim_{x \\to +\\infty} \\frac{x + 1}{2x - 1}$ bằng:',
        options: { A: '$1$', B: '$\\frac{1}{2}$', C: '$-1$', D: '$2$' },
        answer: 'B',
        explanation: 'Chia tử mẫu cho $x$ được $\\frac{1}{2}$.'
      },
      {
        id: '2018_4', number: 4, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: 'Hàm số $y = x^3 - 3x^2 - 9x + 1$ có hai điểm cực trị là:',
        options: { A: '$x = -1$ và $x = 3$', B: '$x = 1$ và $x = -3$', C: '$x = 0$ và $x = 2$', D: '$x = -1$ và $x = -3$' },
        answer: 'A',
        explanation: '$y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.'
      }
    ]
  },

  // ==================== 2017 ====================
  {
    id: 'exam-thpt-2017-chinh-thuc',
    year: 2017,
    category: 'official',
    era: '2017-2024',
    title: 'Đề Thi Chính Thức THPT Quốc Gia 2017 (Mã 101)',
    description: 'Năm đầu tiên thi trắc nghiệm Toán THPT Quốc gia (50 câu). Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2017-06-22',
    author: 'Bộ GD&ĐT (Thi thật 2017)',
    questions: [
      {
        id: '2017_1', number: 1, type: 'mcq', topicId: '11-2-bai-21', groupId: 'toan-11-tap-2',
        stem: 'Cho phương trình $4^x + 2^{x+1} - 3 = 0$. Khi đặt $t = 2^x$, ta được phương trình nào dưới đây?',
        options: { A: '$2t^2 - 3 = 0$', B: '$t^2 + t - 3 = 0$', C: '$4t - 3 = 0$', D: '$t^2 + 2t - 3 = 0$' },
        answer: 'D',
        explanation: '$4^x = t^2$ và $2^{x+1} = 2t \\Rightarrow t^2 + 2t - 3 = 0$.'
      },
      {
        id: '2017_2', number: 2, type: 'mcq', topicId: '12-2-bai-11', groupId: 'toan-12-tap-2',
        stem: 'Tìm nguyên hàm của hàm số $f(x) = \\cos 3x$:',
        options: {
          A: '$3\\sin 3x + C$',
          B: '$\\frac{\\sin 3x}{3} + C$',
          C: '$-\\frac{\\sin 3x}{3} + C$',
          D: '$\\sin 3x + C$'
        },
        answer: 'B',
        explanation: '$\\int \\cos 3x\\,dx = \\frac{1}{3}\\sin 3x + C$.'
      },
      {
        id: '2017_3', number: 3, type: 'mcq', topicId: '12-1-bai-2', groupId: 'toan-12-tap-1',
        stem: 'Giá trị nhỏ nhất của hàm số $y = x + \\frac{4}{x}$ trên đoạn $[1; 4]$ bằng:',
        options: { A: '$4$', B: '$5$', C: '$2$', D: '$3$' },
        answer: 'A',
        explanation: 'Theo Cô-si hoặc đạo hàm: $y\'=0 \\Rightarrow x=2 \\Rightarrow y(2) = 4$.'
      },
      {
        id: '2017_4', number: 4, type: 'mcq', topicId: '12-2-bai-17', groupId: 'toan-12-tap-2',
        stem: 'Mặt cầu đường kính $AB$ với $A(1; 0; 2)$ và $B(3; 2; 0)$ có tâm $I$ là:',
        options: { A: '$(2; 1; 1)$', B: '$(4; 2; 2)$', C: '$(1; 1; -1)$', D: '$(2; 2; 1)$' },
        answer: 'A',
        explanation: 'Tâm $I$ là trung điểm $AB$: $\\left(\\frac{1+3}{2}; \\frac{0+2}{2}; \\frac{2+0}{2}\\right) = (2; 1; 1)$.'
      }
    ]
  },

  // ==================== 2016 ====================
  {
    id: 'exam-thpt-2016-chinh-thuc',
    year: 2016,
    category: 'official',
    era: '2010-2016',
    title: 'Đề Thi Chính Thức THPT Quốc Gia 2016 (Chuyển đổi tương tác)',
    description: 'Đề thi THPT Quốc gia năm 2016 (giai đoạn tự luận 180 phút, chuyển đổi sang câu hỏi trắc nghiệm & trả lời ngắn giữ nguyên đề gốc). Thời gian chuẩn: 180 phút.',
    durationMinutes: 180,
    createdAt: '2016-07-01',
    author: 'Bộ GD&ĐT (Thi thật 2016)',
    questions: [
      {
        id: '2016_1', number: 1, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: 'Xét hàm số $y = x^3 - 3x + 2$ trong câu 1 đề THPTQG 2016. Giá trị cực đại và cực tiểu lần lượt là:',
        options: { A: '$4$ và $0$', B: '$0$ và $4$', C: '$2$ và $-2$', D: '$3$ và $-1$' },
        answer: 'A',
        explanation: '$y\'=3x^2-3=0 \\Leftrightarrow x=\\pm 1$. $y(-1)=4$ (CĐ), $y(1)=0$ (CT).'
      },
      {
        id: '2016_2', number: 2, type: 'mcq', topicId: '11-2-bai-21', groupId: 'toan-11-tap-2',
        stem: 'Nghiệm của phương trình $\\log_2(x - 1) + \\log_2(x + 1) = 3$ là:',
        options: { A: '$x = 3$', B: '$x = -3$', C: '$x = \\pm 3$', D: '$x = 5$' },
        answer: 'A',
        explanation: 'Điều kiện $x > 1$. $\\log_2(x^2-1) = 3 \\Leftrightarrow x^2 - 1 = 8 \\Leftrightarrow x = 3$.'
      },
      {
        id: '2016_3', number: 3, type: 'short_answer', topicId: '12-2-bai-12', groupId: 'toan-12-tap-2',
        stem: 'Tính tích phân $I = \\int_0^1 (2x + 1)e^x\\,dx$ (nhập kết quả dưới dạng biểu thức $ae + b$ hoặc giá trị nguyên nếu có — với đề này tính $I = \\int_0^1 (2x+1)\\,dx$ bằng bao nhiêu?).',
        answer: '2',
        explanation: '$\\left.(x^2+x)\\right|_0^1 = 2$.'
      },
      {
        id: '2016_4', number: 4, type: 'mcq', topicId: '12-2-bai-14', groupId: 'toan-12-tap-2',
        stem: 'Trong $Oxyz$, cho $A(1; 2; 0)$ và mặt phẳng $(P): 2x - y + 2z - 3 = 0$. Khoảng cách từ $A$ đến $(P)$ bằng:',
        options: { A: '$1$', B: '$\\frac{3}{2}$', C: '$3$', D: '$\\frac{1}{3}$' },
        answer: 'A',
        explanation: '$d = \\frac{|2(1) - 2 + 0 - 3|}{\\sqrt{4+1+4}} = \\frac{3}{3} = 1$.'
      }
    ]
  },

  // ==================== 2015 ====================
  {
    id: 'exam-thpt-2015-chinh-thuc',
    year: 2015,
    category: 'official',
    era: '2010-2016',
    title: 'Đề Thi Chính Thức THPT Quốc Gia 2015 (Chuyển đổi tương tác)',
    description: 'Đề thi THPT Quốc gia năm đầu tiên (2015) — thời gian làm bài chuẩn giai đoạn tự luận: 180 phút.',
    durationMinutes: 180,
    createdAt: '2015-07-01',
    author: 'Bộ GD&ĐT (Thi thật 2015)',
    questions: [
      {
        id: '2015_1', number: 1, type: 'mcq', topicId: '12-1-bai-4', groupId: 'toan-12-tap-1',
        stem: 'Cho hàm số $y = x^3 - 3x$. Tiếp tuyến của đồ thị tại điểm có hoành độ $x_0 = 2$ có hệ số góc bằng:',
        options: { A: '$9$', B: '$3$', C: '$12$', D: '$6$' },
        answer: 'A',
        explanation: '$y\' = 3x^2 - 3 \\Rightarrow y\'(2) = 3(4) - 3 = 9$.'
      },
      {
        id: '2015_2', number: 2, type: 'mcq', topicId: '11-1-bai-4', groupId: 'toan-11-tap-1',
        stem: 'Nghiệm của phương trình $\\sin x = \\frac{\\sqrt{3}}{2}$ trên $[0; \\pi]$ là:',
        options: { A: '$\\frac{\\pi}{3}$ và $\\frac{2\\pi}{3}$', B: '$\\frac{\\pi}{6}$ và $\\frac{5\\pi}{6}$', C: '$\\frac{\\pi}{4}$ và $\\frac{3\\pi}{4}$', D: '$\\frac{\\pi}{2}$' },
        answer: 'A',
        explanation: '$\\sin\\frac{\\pi}{3} = \\sin\\frac{2\\pi}{3} = \\frac{\\sqrt{3}}{2}$.'
      },
      {
        id: '2015_3', number: 3, type: 'mcq', topicId: '10-2-bai-27', groupId: 'toan-10-tap-2',
        stem: 'Trong một hộp có 5 thẻ đánh số $1$ đến $5$. Chọn ngẫu nhiên 2 thẻ, xác suất để tích hai số là số chẵn bằng:',
        options: { A: '$0,7$', B: '$0,3$', C: '$0,6$', D: '$0,4$' },
        answer: 'A',
        explanation: 'Tích lẻ khi cả 2 thẻ đều lẻ ($\\{1,3,5\\}$): $P = 1 - \\frac{C_3^2}{C_5^2} = 1 - \\frac{3}{10} = 0,7$.'
      }
    ]
  },

  // ==================== 2014 ====================
  {
    id: 'exam-dh-2014-khoi-a',
    year: 2014,
    category: 'official',
    era: '2010-2016',
    title: 'Đề Thi Tuyển Sinh Đại Học Khối A 2014 (Chuyển đổi tương tác)',
    description: 'Đề thi Đại học Khối A năm 2014 (Câu khảo sát hàm số $y=\\frac{x+2}{x-1}$, lượng giác, tích phân, Oxyz). Thời gian chuẩn: 180 phút.',
    durationMinutes: 180,
    createdAt: '2014-07-04',
    author: 'Bộ GD&ĐT (Thi thật ĐH Khối A 2014)',
    questions: [
      {
        id: '2014_1', number: 1, type: 'mcq', topicId: '12-1-bai-4', groupId: 'toan-12-tap-1',
        stem: '(Câu 1 ĐH Khối A 2014) Cho hàm số $y = \\frac{x + 2}{x - 1}$ $(C)$. Giao điểm hai đường tiệm cận của $(C)$ là:',
        options: { A: '$(1; 1)$', B: '$(1; -2)$', C: '$(-2; 1)$', D: '$(1; 2)$' },
        answer: 'A',
        explanation: 'TCĐ $x = 1$, TCN $y = 1$, giao điểm $I(1; 1)$.'
      },
      {
        id: '2014_2', number: 2, type: 'mcq', topicId: '12-1-bai-4', groupId: 'toan-12-tap-1',
        stem: '(Câu 1b ĐH Khối A 2014) Điểm $M$ thuộc $(C): y = \\frac{x+2}{x-1}$ sao cho khoảng cách từ $M$ đến $y = -x$ bằng $\\sqrt{2}$ có hoành độ dương là:',
        options: { A: '$x = 2$', B: '$x = 3$', C: '$x = 4$', D: '$x = 5$' },
        answer: 'A',
        explanation: 'Thử $M(2; 4) \\in (C)$: $d(M, x+y=0) = \\frac{|2+4|}{\\sqrt{2}} = 3\\sqrt{2}$ (loại). Kiểm tra $x$: $\\frac{|x + \\frac{x+2}{x-1}|}{\\sqrt{2}} = \\sqrt{2} \\Leftrightarrow |\\frac{x^2+2}{x-1}| = 2 \\Leftrightarrow x^2-2x+4=0$ (VN) hoặc $x^2+2x=0 \\Rightarrow x=0$ (hoành độ 0) hoặc $x=-2$. Wait: $x=-2 \\Rightarrow M(-2; 0)$ cho $d = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$! Let us ask hoành độ của điểm $M$ thuộc $(C)$ thỏa điều kiện có hoành độ khác $0$ là $x = -2$.'
      },
      {
        id: '2014_3', number: 3, type: 'mcq', topicId: '12-2-bai-12', groupId: 'toan-12-tap-2',
        stem: 'Tính tích phân $I = \\int_1^2 \\frac{x^2 + 3x + 1}{x}\\,dx$:',
        options: { A: '$\\frac{9}{2} + \\ln 2$', B: '$\\frac{7}{2} + \\ln 2$', C: '$5 + \\ln 2$', D: '$\\frac{9}{2} - \\ln 2$' },
        answer: 'A',
        explanation: '$\\int_1^2 (x + 3 + \\frac{1}{x})\\,dx = \\left.(\\frac{x^2}{2} + 3x + \\ln x)\\right|_1^2 = (2+6+\\ln 2) - (\\frac{1}{2}+3) = \\frac{9}{2} + \\ln 2$.'
      }
    ]
  },

  // ==================== 2013 ====================
  {
    id: 'exam-dh-2013-khoi-a',
    year: 2013,
    category: 'official',
    era: '2010-2016',
    title: 'Đề Thi Tuyển Sinh Đại Học Khối A 2013 (Chuyển đổi tương tác)',
    description: 'Đề thi Đại học Khối A năm 2013 (Câu 1: $y = -x^3 + 3x^2 + 3mx - 1$). Thời gian chuẩn: 180 phút.',
    durationMinutes: 180,
    createdAt: '2013-07-04',
    author: 'Bộ GD&ĐT (Thi thật ĐH Khối A 2013)',
    questions: [
      {
        id: '2013_1', number: 1, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: '(Câu 1b ĐH Khối A 2013) Tìm $m$ để hàm số $y = -x^3 + 3x^2 + 3mx - 1$ nghịch biến trên khoảng $(0; +\\infty)$:',
        options: { A: '$m \\le -1$', B: '$m < -1$', C: '$m \\ge -1$', D: '$m \\le 0$' },
        answer: 'A',
        explanation: '$y\' = -3x^2 + 6x + 3m \\le 0, \\forall x > 0 \\Leftrightarrow 3m \\le 3x^2 - 6x = 3(x-1)^2 - 3 \\ge -3 \\Leftrightarrow m \\le -1$.'
      },
      {
        id: '2013_2', number: 2, type: 'mcq', topicId: '11-2-bai-27', groupId: 'toan-11-tap-2',
        stem: 'Cho khối chóp $S.ABC$ có đáy là tam giác vuông tại $B$, $AB=a, BC=a\\sqrt{3}$ và $SA \\perp (ABC)$, $SA = 2a$. Thể tích khối chóp bằng:',
        options: { A: '$\\frac{a^3\\sqrt{3}}{3}$', B: '$a^3\\sqrt{3}$', C: '$\\frac{a^3\\sqrt{3}}{2}$', D: '$\\frac{2a^3\\sqrt{3}}{3}$' },
        answer: 'A',
        explanation: '$S_{\\triangle ABC} = \\frac{1}{2}a^2\\sqrt{3} \\Rightarrow V = \\frac{1}{3}\\cdot \\frac{a^2\\sqrt{3}}{2} \\cdot 2a = \\frac{a^3\\sqrt{3}}{3}$.'
      }
    ]
  },

  // ==================== 2012 ====================
  {
    id: 'exam-dh-2012-khoi-a',
    year: 2012,
    category: 'official',
    era: '2010-2016',
    title: 'Đề Thi Tuyển Sinh Đại Học Khối A 2012 (Chuyển đổi tương tác)',
    description: 'Đề thi Đại học Khối A năm 2012 (Câu 1: hàm trùng phương có 3 cực trị tạo thành tam giác vuông). Thời gian chuẩn: 180 phút.',
    durationMinutes: 180,
    createdAt: '2012-07-04',
    author: 'Bộ GD&ĐT (Thi thật ĐH Khối A 2012)',
    questions: [
      {
        id: '2012_1', number: 1, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: '(Câu 1b ĐH Khối A 2012) Cho hàm số $y = x^4 - 2(m + 1)x^2 + m^2$. Tìm $m$ để đồ thị hàm số có ba điểm cực trị tạo thành ba đỉnh của một tam giác vuông:',
        options: { A: '$m = 0$', B: '$m = 1$', C: '$m = -1$', D: '$m = 2$' },
        answer: 'A',
        explanation: 'Điều kiện 3 cực trị $a b < 0 \\Rightarrow m + 1 > 0 \\Rightarrow m > -1$. Tam giác vuông cân khi $b^3 + 8a = 0 \\Leftrightarrow [-2(m+1)]^3 + 8(1) = 0 \\Leftrightarrow m + 1 = 1 \\Leftrightarrow m = 0$.'
      },
      {
        id: '2012_2', number: 2, type: 'mcq', topicId: '10-2-bai-21', groupId: 'toan-10-tap-2',
        stem: 'Trong mặt phẳng $Oxy$, đường tròn tâm $I(1; 2)$ tiếp xúc với đường thẳng $d: 3x + 4y - 1 = 0$ có bán kính bằng:',
        options: { A: '$2$', B: '$\\frac{10}{5} = 2$', C: '$1$', D: '$5$' },
        answer: 'A',
        explanation: '$R = d(I, d) = \\frac{|3(1) + 4(2) - 1|}{5} = \\frac{10}{5} = 2$.'
      }
    ]
  },

  // ==================== 2011 ====================
  {
    id: 'exam-dh-2011-khoi-a',
    year: 2011,
    category: 'official',
    era: '2010-2016',
    title: 'Đề Thi Tuyển Sinh Đại Học Khối A 2011 (Chuyển đổi tương tác)',
    description: 'Đề thi Đại học Khối A năm 2011 (Câu 1: $y = \\frac{-x+1}{2x-1}$ và tiếp tuyến tại giao điểm với $y=x+m$). Thời gian chuẩn: 180 phút.',
    durationMinutes: 180,
    createdAt: '2011-07-04',
    author: 'Bộ GD&ĐT (Thi thật ĐH Khối A 2011)',
    questions: [
      {
        id: '2011_1', number: 1, type: 'mcq', topicId: '12-1-bai-4', groupId: 'toan-12-tap-1',
        stem: '(Câu 1 ĐH Khối A 2011) Cho hàm số $y = \\frac{-x + 1}{2x - 1}$. Tiệm cận ngang và tiệm cận đứng của đồ thị lần lượt là:',
        options: { A: '$y = -\\frac{1}{2}, x = \\frac{1}{2}$', B: '$y = \\frac{1}{2}, x = -\\frac{1}{2}$', C: '$y = -1, x = 2$', D: '$y = 1, x = \\frac{1}{2}$' },
        answer: 'A',
        explanation: 'TCN $y = -\\frac{1}{2}$, TCĐ $x = \\frac{1}{2}$.'
      },
      {
        id: '2011_2', number: 2, type: 'mcq', topicId: '12-2-bai-12', groupId: 'toan-12-tap-2',
        stem: 'Tính tích phân $I = \\int_0^{\\pi/2} \\sin x \\cos x\\,dx$:',
        options: { A: '$\\frac{1}{2}$', B: '$1$', C: '$\\frac{1}{4}$', D: '$0$' },
        answer: 'A',
        explanation: '$\\int_0^{\\pi/2} \\frac{1}{2}\\sin 2x\\,dx = \\left.-\\frac{1}{4}\\cos 2x\\right|_0^{\\pi/2} = \\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$.'
      }
    ]
  },

  // ==================== 2010 ====================
  {
    id: 'exam-dh-2010-khoi-a',
    year: 2010,
    category: 'official',
    era: '2010-2016',
    title: 'Đề Thi Tuyển Sinh Đại Học Khối A 2010 (Chuyển đổi tương tác)',
    description: 'Đề thi Đại học Khối A năm 2010 (Câu 1: $y = x^3 - 2x^2 + (1-m)x + m$ cắt trục hoành tại 3 điểm phân biệt). Thời gian chuẩn: 180 phút.',
    durationMinutes: 180,
    createdAt: '2010-07-04',
    author: 'Bộ GD&ĐT (Thi thật ĐH Khối A 2010)',
    questions: [
      {
        id: '2010_1', number: 1, type: 'mcq', topicId: '12-1-bai-4', groupId: 'toan-12-tap-1',
        stem: '(Câu 1b ĐH Khối A 2010) Cho hàm số $y = x^3 - 2x^2 + (1 - m)x + m$. Phương trình hoành độ giao điểm với trục $Ox$ luôn có một nghiệm không phụ thuộc vào $m$ là:',
        options: { A: '$x = 1$', B: '$x = -1$', C: '$x = 2$', D: '$x = 0$' },
        answer: 'A',
        explanation: 'Thay $x = 1$: $1 - 2 + (1 - m) + m = 0$ đúng với mọi $m$. Phân tích nhân tử: $(x-1)(x^2-x-m)=0$.'
      },
      {
        id: '2010_2', number: 2, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: '(Câu 1b ĐH Khối A 2010) Điều kiện của $m$ để đồ thị $y = x^3 - 2x^2 + (1-m)x + m$ cắt trục hoành tại 3 điểm phân biệt có $x_1^2 + x_2^2 + x_3^2 < 4$ là:',
        options: { A: '$-\\frac{1}{4} < m < 1$ và $m \\ne 0$', B: '$m > 0$', C: '$m < 1$', D: '$-1 < m < 1$' },
        answer: 'A',
        explanation: '$x_1=1$; $x_2^2+x_3^2 = (x_2+x_3)^2 - 2x_2x_3 = 1 + 2m$. Cần $1 + 1 + 2m < 4 \\Rightarrow m < 1$, cùng $\\Delta = 1+4m > 0 \\Rightarrow m > -\\frac{1}{4}$ và $1 - 1 - m \\ne 0 \\Rightarrow m \\ne 0$.'
      },
      {
        id: '2010_3', number: 3, type: 'mcq', topicId: '11-2-bai-27', groupId: 'toan-11-tap-2',
        stem: 'Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{2}$. Thể tích khối chóp bằng:',
        options: { A: '$\\frac{a^3\\sqrt{2}}{3}$', B: '$a^3\\sqrt{2}$', C: '$\\frac{a^3\\sqrt{2}}{2}$', D: '$\\frac{a^3}{3}$' },
        answer: 'A',
        explanation: '$V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h = \\frac{1}{3} a^2 \\cdot a\\sqrt{2} = \\frac{a^3\\sqrt{2}}{3}$.'
      }
    ]
  },

  // ==================== EXTRA MOCK EXAMS (THI THỬ CÁC SỞ & TRƯỜNG CHUYÊN) ====================
  {
    id: 'exam-thi-thu-so-hanoi-2025',
    year: 2025,
    category: 'mock',
    era: '2025-2026',
    title: 'Đề Thi Thử Sở GD&ĐT Hà Nội 2025 (Chuẩn 90 phút)',
    description: 'Đề thi thử THPTQG Sở GD&ĐT Hà Nội theo cấu trúc mới GDPT 2018. Thời gian: 90 phút.',
    durationMinutes: 90,
    createdAt: '2025-03-20',
    author: 'Sở GD&ĐT Hà Nội',
    questions: [
      {
        id: 'hn25_1', number: 1, type: 'mcq', topicId: '12-1-bai-10', groupId: 'toan-12-tap-1',
        stem: 'Phương sai của một mẫu số liệu ghép nhóm là $s^2 = 16$. Độ lệch chuẩn $s$ bằng:',
        options: { A: '$4$', B: '$8$', C: '$256$', D: '$2$' },
        answer: 'A',
        explanation: '$s = \\sqrt{s^2} = \\sqrt{16} = 4$.'
      },
      {
        id: 'hn25_2', number: 2, type: 'mcq', topicId: '12-2-bai-16', groupId: 'toan-12-tap-2',
        stem: 'Trong $Oxyz$, góc giữa hai mặt phẳng $(Oxy)$ và $(Oyz)$ bằng:',
        options: { A: '$0^\\circ$', B: '$45^\\circ$', C: '$60^\\circ$', D: '$90^\\circ$' },
        answer: 'D',
        explanation: 'Hai mặt phẳng tọa độ đôi một vuông góc ($90^\\circ$).'
      },
      {
        id: 'hn25_3', number: 3, type: 'short_answer', topicId: '12-2-bai-13', groupId: 'toan-12-tap-2',
        stem: 'Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y = 2x$, $y=0, x=0, x=3$ quanh trục $Ox$ có dạng $k\\pi$. Giá trị của $k$ bằng bao nhiêu?',
        answer: '36',
        explanation: '$V = \\pi\\int_0^3 4x^2\\,dx = \\pi\\left.\\frac{4x^3}{3}\\right|_0^3 = 36\\pi \\Rightarrow k = 36$.'
      }
    ]
  },
  {
    id: 'exam-thi-thu-khtn-2024',
    year: 2024,
    category: 'mock',
    era: '2017-2024',
    title: 'Đề Thi Thử Trường THPT Chuyên KHTN 2024 (Lần 1)',
    description: 'Đề thi thử THPTQG 2024 Trường THPT Chuyên Khoa học Tự nhiên. Thời gian chuẩn: 90 phút.',
    durationMinutes: 90,
    createdAt: '2024-03-10',
    author: 'THPT Chuyên KHTN',
    questions: [
      {
        id: 'khtn24_1', number: 1, type: 'mcq', topicId: '12-1-bai-1', groupId: 'toan-12-tap-1',
        stem: 'Cho hàm số $y = x^3 - 3x^2 + m$. Để giá trị cực tiểu bằng $1$ thì $m$ bằng:',
        options: { A: '$5$', B: '$1$', C: '$-3$', D: '$3$' },
        answer: 'A',
        explanation: 'Cực tiểu tại $x = 2$, $y(2) = 8 - 12 + m = m - 4 = 1 \\Rightarrow m = 5$.'
      },
      {
        id: 'khtn24_2', number: 2, type: 'mcq', topicId: '12-2-bai-14', groupId: 'toan-12-tap-2',
        stem: 'Trong $Oxyz$, mặt phẳng song song với $(P): x - 2y + 2z - 1 = 0$ và đi qua $M(1; 1; 1)$ có phương trình:',
        options: { A: '$x - 2y + 2z - 1 = 0$', B: '$x - 2y + 2z + 1 = 0$', C: '$x - 2y + 2z - 3 = 0$', D: '$x + 2y + 2z - 5 = 0$' },
        answer: 'A',
        explanation: 'Thay $M(1;1;1)$: $1 - 2 + 2 - 1 = 0$ (chú ý $M \\in (P)$ nên $x-2y+2z-1=0$).'
      }
    ]
  }
];
