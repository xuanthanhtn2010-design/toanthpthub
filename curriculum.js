window.CurriculumData = {
  volumes: [
    { id: 'toan-10-tap-1', grade: 10, term: 1, label: 'Lớp 10 – Tập 1' },
    { id: 'toan-10-tap-2', grade: 10, term: 2, label: 'Lớp 10 – Tập 2' },
    { id: 'toan-11-tap-1', grade: 11, term: 1, label: 'Lớp 11 – Tập 1' },
    { id: 'toan-11-tap-2', grade: 11, term: 2, label: 'Lớp 11 – Tập 2' },
    { id: 'toan-12-tap-1', grade: 12, term: 1, label: 'Lớp 12 – Tập 1' },
    { id: 'toan-12-tap-2', grade: 12, term: 2, label: 'Lớp 12 – Tập 2' }
  ],

  chapters: [
    // ================= TOÁN 10 – TẬP 1 =================
    { id: '10-1-c1', volumeId: 'toan-10-tap-1', title: 'Chương I. Mệnh đề và tập hợp' },
    { id: '10-1-c2', volumeId: 'toan-10-tap-1', title: 'Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn' },
    { id: '10-1-c3', volumeId: 'toan-10-tap-1', title: 'Chương III. Hệ thức lượng trong tam giác' },
    { id: '10-1-c4', volumeId: 'toan-10-tap-1', title: 'Chương IV. Vectơ' },
    { id: '10-1-c5', volumeId: 'toan-10-tap-1', title: 'Chương V. Các số đặc trưng của mẫu số liệu không ghép nhóm' },

    // ================= TOÁN 10 – TẬP 2 =================
    { id: '10-2-c6', volumeId: 'toan-10-tap-2', title: 'Chương VI. Hàm số, đồ thị và ứng dụng' },
    { id: '10-2-c7', volumeId: 'toan-10-tap-2', title: 'Chương VII. Phương pháp tọa độ trong mặt phẳng' },
    { id: '10-2-c8', volumeId: 'toan-10-tap-2', title: 'Chương VIII. Đại số tổ hợp' },
    { id: '10-2-c9', volumeId: 'toan-10-tap-2', title: 'Chương IX. Tính xác suất theo định nghĩa cổ điển' },

    // ================= TOÁN 11 – TẬP 1 =================
    { id: '11-1-c1', volumeId: 'toan-11-tap-1', title: 'Chương I. Hàm số lượng giác và phương trình lượng giác' },
    { id: '11-1-c2', volumeId: 'toan-11-tap-1', title: 'Chương II. Dãy số. Cấp số cộng và cấp số nhân' },
    { id: '11-1-c3', volumeId: 'toan-11-tap-1', title: 'Chương III. Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm' },
    { id: '11-1-c4', volumeId: 'toan-11-tap-1', title: 'Chương IV. Quan hệ song song trong không gian' },
    { id: '11-1-c5', volumeId: 'toan-11-tap-1', title: 'Chương V. Giới hạn. Hàm số liên tục' },

    // ================= TOÁN 11 – TẬP 2 =================
    { id: '11-2-c6', volumeId: 'toan-11-tap-2', title: 'Chương VI. Hàm số mũ và hàm số lôgarit' },
    { id: '11-2-c7', volumeId: 'toan-11-tap-2', title: 'Chương VII. Quan hệ vuông góc trong không gian' },
    { id: '11-2-c8', volumeId: 'toan-11-tap-2', title: 'Chương VIII. Các quy tắc tính xác suất' },
    { id: '11-2-c9', volumeId: 'toan-11-tap-2', title: 'Chương IX. Đạo hàm' },

    // ================= TOÁN 12 – TẬP 1 =================
    { id: '12-1-c1', volumeId: 'toan-12-tap-1', title: 'Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số' },
    { id: '12-1-c2', volumeId: 'toan-12-tap-1', title: 'Chương II. Vectơ và hệ trục tọa độ trong không gian' },
    { id: '12-1-c3', volumeId: 'toan-12-tap-1', title: 'Chương III. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm' },

    // ================= TOÁN 12 – TẬP 2 =================
    { id: '12-2-c4', volumeId: 'toan-12-tap-2', title: 'Chương IV. Nguyên hàm và tích phân' },
    { id: '12-2-c5', volumeId: 'toan-12-tap-2', title: 'Chương V. Phương pháp tọa độ trong không gian' },
    { id: '12-2-c6', volumeId: 'toan-12-tap-2', title: 'Chương VI. Xác suất có điều kiện' }
  ],
  // Mỗi bài đều có 5 trường chuẩn: definition, properties, notes, examples, extension
  lessons: [
    // ---------- TOÁN 10 – TẬP 1 ----------
    {
      id: '10-1-b1',
      chapterId: '10-1-c1',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 1. Mệnh đề',
      summary: 'Mệnh đề, mệnh đề chứa biến, phủ định, kéo theo, tương đương và ký hiệu lượng từ.',
      theory: {
        definition: [
          'Mệnh đề là một khẳng định đúng hoặc sai. Không có mệnh đề vừa đúng vừa sai.',
          'Mệnh đề chứa biến là câu chứa biến mà tính đúng sai phụ thuộc giá trị của biến, ví dụ $P(n)$: "$n$ chia hết cho $3$".',
          'Phủ định của $P$, kí hiệu $\\overline{P}$, đúng khi $P$ sai và sai khi $P$ đúng.',
          'Mệnh đề kéo theo $P \\Rightarrow Q$: "Nếu $P$ thì $Q$", chỉ sai khi $P$ đúng và $Q$ sai. Mệnh đề đảo của $P \\Rightarrow Q$ là $Q \\Rightarrow P$.',
          'Mệnh đề tương đương $P \\Leftrightarrow Q$: "$P$ khi và chỉ khi $Q$", đúng khi cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ đều đúng.',
          'Kí hiệu $\\forall$: "với mọi"; $\\exists$: "tồn tại (có ít nhất một)".'
        ],
        properties: [
          'Trong định lí $P \\Rightarrow Q$: $P$ là giả thiết, $Q$ là kết luận; $P$ là điều kiện đủ để có $Q$, $Q$ là điều kiện cần để có $P$.',
          'Khi $P \\Leftrightarrow Q$ đúng: $P$ là điều kiện cần và đủ để có $Q$.',
          'Phủ định của "$\\forall x \\in X, P(x)$" là "$\\exists x \\in X, \\overline{P(x)}$".',
          'Phủ định của "$\\exists x \\in X, P(x)$" là "$\\forall x \\in X, \\overline{P(x)}$".'
        ],
        notes: [
          'Câu hỏi, câu cảm thán, câu mệnh lệnh không phải mệnh đề.',
          'Khi lấy phủ định dấu so sánh: $= \\leftrightarrow \\neq$, $> \\leftrightarrow \\le$, $< \\leftrightarrow \\ge$.',
          'Mệnh đề đảo của một mệnh đề đúng chưa chắc đúng.'
        ],
        examples: [
          'Ví dụ 1: $P$: "$\\forall x \\in \\mathbb{R}, x^2 > 0$" là mệnh đề sai (vì $x = 0$). Phủ định $\\overline{P}$: "$\\exists x \\in \\mathbb{R}, x^2 \\le 0$" là mệnh đề đúng.',
          'Ví dụ 2: "Nếu $n$ chia hết cho $6$ thì $n$ chia hết cho $3$" đúng; mệnh đề đảo "Nếu $n$ chia hết cho $3$ thì $n$ chia hết cho $6$" sai (ví dụ $n = 9$).'
        ],
        extension: [
          'Phủ định của $P \\Rightarrow Q$ là "$P$ và $\\overline{Q}$". Mệnh đề $P \\Rightarrow Q$ cùng tính đúng sai với $\\overline{Q} \\Rightarrow \\overline{P}$ (mệnh đề phản đảo), là cơ sở của phép chứng minh gián tiếp.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Mệnh Đề, Mệnh Đề Chứa Biến-  Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=xtYqUS8_pZM', videoId: 'xtYqUS8_pZM' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Đại số 10 - Bài 1 : Mệnh đề toán học ( chương trình mới )', url: 'https://www.youtube.com/watch?v=ArLunKleahE', videoId: 'ArLunKleahE' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Đại số 10 : Live 1 : Mệnh đề full ( chương trình mới )', url: 'https://www.youtube.com/watch?v=IEaiXmrftqo', videoId: 'IEaiXmrftqo' }
      ]
    },
    {
      id: '10-1-b2',
      chapterId: '10-1-c1',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 2. Tập hợp và các phép toán trên tập hợp',
      summary: 'Cách cho tập hợp, tập con, giao, hợp, hiệu, phần bù và các tập hợp số.',
      theory: {
        definition: [
          'Tập hợp cho bằng cách liệt kê phần tử hoặc nêu tính chất đặc trưng. $a \\in S$: $a$ thuộc $S$; $a \\notin S$: $a$ không thuộc $S$; $n(S)$ là số phần tử của tập hữu hạn $S$; tập rỗng $\\emptyset$ không có phần tử nào.',
          'Tập con: $T \\subset S$ khi mọi phần tử của $T$ đều thuộc $S$. Bằng nhau: $S = T$ khi $S \\subset T$ và $T \\subset S$.',
          'Giao: $S \\cap T = \\{x \\mid x \\in S \\text{ và } x \\in T\\}$; Hợp: $S \\cup T = \\{x \\mid x \\in S \\text{ hoặc } x \\in T\\}$.',
          'Hiệu: $S \\setminus T = \\{x \\mid x \\in S \\text{ và } x \\notin T\\}$. Nếu $T \\subset S$ thì $S \\setminus T$ là phần bù $C_S T$.'
        ],
        properties: [
          '$\\emptyset \\subset A$; $A \\subset A$; nếu $A \\subset B$ và $B \\subset C$ thì $A \\subset C$.',
          'Quan hệ các tập số: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.',
          '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.',
          'Khoảng, đoạn, nửa khoảng trên $\\mathbb{R}$: $(a;b)$ là $a < x < b$; $[a;b]$ là $a \\le x \\le b$; $[a;b)$ là $a \\le x < b$; $(a;b]$ là $a < x \\le b$; $(a;+\\infty)$ là $x > a$; $[a;+\\infty)$ là $x \\ge a$; $(-\\infty;b)$ là $x < b$; $(-\\infty;b]$ là $x \\le b$.'
        ],
        notes: [
          'Phân biệt $\\in$ (phần tử – tập hợp) với $\\subset$ (tập hợp – tập hợp).',
          '$\\emptyset$ khác $\\{\\emptyset\\}$ và khác $\\{0\\}$. Tại $\\pm\\infty$ luôn dùng ngoặc tròn.'
        ],
        examples: [
          'Ví dụ 1: Cho $A = [-2;3)$, $B = (1;5]$. Khi đó $A \\cap B = (1;3)$, $A \\cup B = [-2;5]$, $A \\setminus B = [-2;1]$, $C_{\\mathbb{R}}A = (-\\infty;-2) \\cup [3;+\\infty)$.',
          'Ví dụ 2: Lớp có $25$ bạn thích bóng đá, $18$ bạn thích cầu lông, $7$ bạn thích cả hai. Số bạn thích ít nhất một môn là $25 + 18 - 7 = 36$.'
        ],
        extension: [
          'Tập có $n$ phần tử có $2^n$ tập con. Luật De Morgan: $C_X(A \\cup B) = C_X A \\cap C_X B$; $C_X(A \\cap B) = C_X A \\cup C_X B$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Tập Hợp và Các Phép Toán Trên Tập Hợp (Toán 10 - Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=a4p0uvdJTO8', videoId: 'a4p0uvdJTO8' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Đại số 10 - Bài 2 : Tập hợp ̣( chương trình mới )', url: 'https://www.youtube.com/watch?v=8SW5qJm2c3s', videoId: '8SW5qJm2c3s' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Đại số 10 - Bài 3 : Các phép toán của tập hợp từ cơ bản đến nâng cao (chương trình mới)', url: 'https://www.youtube.com/watch?v=zx6yV9LeR6M', videoId: 'zx6yV9LeR6M' }
      ]
    },
    {
      id: '10-1-b3',
      chapterId: '10-1-c2',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 3. Bất phương trình bậc nhất hai ẩn',
      summary: 'Khái niệm, miền nghiệm và cách biểu diễn miền nghiệm của bất phương trình bậc nhất hai ẩn.',
      theory: {
        definition: [
          'Bất phương trình bậc nhất hai ẩn $x, y$ có dạng $ax + by < c$ (hoặc $>$, $\\le$, $\\ge$), với $a, b$ không đồng thời bằng $0$.',
          'Cặp $(x_0; y_0)$ là nghiệm nếu $ax_0 + by_0 < c$ đúng. Tập hợp các điểm $(x_0; y_0)$ như vậy là miền nghiệm.'
        ],
        properties: [
          'Đường thẳng $d: ax + by = c$ chia mặt phẳng thành hai nửa mặt phẳng: một nửa là miền nghiệm của $ax + by < c$, nửa kia của $ax + by > c$.',
          'Các bước biểu diễn miền nghiệm: (1) Vẽ đường thẳng $d$; (2) Lấy điểm thử $M(x_0; y_0) \\notin d$ (thường là $O(0;0)$ khi $c \\neq 0$); (3) So sánh $ax_0 + by_0$ với $c$: nếu thỏa mãn thì lấy nửa mặt phẳng chứa $M$, ngược lại lấy nửa không chứa $M$.'
        ],
        notes: [
          'Với $<, >$: miền nghiệm không kể biên $d$ (vẽ nét đứt). Với $\\le, \\ge$: kể cả biên $d$ (vẽ nét liền).',
          'Bất phương trình bậc nhất hai ẩn có vô số nghiệm. Nhân hai vế với số âm phải đổi chiều bất đẳng thức.'
        ],
        examples: [
          'Ví dụ: Biểu diễn miền nghiệm của $x + 2y \\le 4$. Vẽ $d: x + 2y = 4$ đi qua $(4;0)$ và $(0;2)$. Thử $O(0;0)$: $0 \\le 4$ đúng, nên miền nghiệm là nửa mặt phẳng bờ $d$ chứa $O$, kể cả bờ $d$.'
        ],
        extension: [
          'Miền nghiệm của bất phương trình bậc nhất hai ẩn là một miền phẳng mở hoặc đóng bị chặn bởi một đường thẳng trong mặt phẳng tọa độ.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Bất Phương Trình và Hệ BPT Bậc Nhất Hai Ẩn - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=u0Oso1BelZc', videoId: 'u0Oso1BelZc' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Đại số 10 | Bài 4 : Bất phương trình bậc nhất 2 ẩn ( chương trình mới )', url: 'https://www.youtube.com/watch?v=z6G25o2KRKA', videoId: 'z6G25o2KRKA' }
      ]
    },
    {
      id: '10-1-b4',
      chapterId: '10-1-c2',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 4. Hệ bất phương trình bậc nhất hai ẩn',
      summary: 'Miền nghiệm của hệ bất phương trình bậc nhất hai ẩn và bài toán quy hoạch tuyến tính cơ bản.',
      theory: {
        definition: [
          'Hệ bất phương trình bậc nhất hai ẩn gồm hai hay nhiều bất phương trình bậc nhất hai ẩn.',
          'Nghiệm của hệ là cặp số thỏa mãn đồng thời mọi bất phương trình; miền nghiệm của hệ là giao các miền nghiệm thành phần.'
        ],
        properties: [
          'Cách xác định miền nghiệm: biểu diễn từng miền nghiệm trên cùng mặt phẳng tọa độ, gạch bỏ phần không thuộc; phần còn lại là miền nghiệm của hệ.',
          'Nếu miền nghiệm là miền đa giác thì giá trị lớn nhất (nhỏ nhất) của $F(x;y) = ax + by$ trên miền đó đạt tại một đỉnh của đa giác.'
        ],
        notes: [
          'Bài toán thực tế: đặt ẩn, nêu đủ điều kiện (thường $x \\ge 0, y \\ge 0$), lập hệ, tìm các đỉnh của miền nghiệm, tính $F$ tại các đỉnh rồi so sánh.',
          'Quy tắc đỉnh áp dụng cho miền đa giác; miền không bị chặn cần xét thêm.'
        ],
        examples: [
          'Ví dụ: Tìm GTLN của $F = 3x + 2y$ với $x \\ge 0, y \\ge 0, x + y \\le 4, x \\le 3$. Miền nghiệm là tứ giác có các đỉnh $O(0;0), A(3;0), B(3;1), C(0;4)$, giá trị $F$ lần lượt là $0, 9, 11, 8$. Vậy $\\max F = 11$ tại $(3;1)$.'
        ],
        extension: [
          'Ứng dụng trực tiếp trong bài toán tối ưu sản xuất, phân bổ nguồn lực hoặc phối trộn nguyên liệu trong kinh tế và kỹ thuật.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài Toán Thực Tế - Hệ Bất Phương Trình Bậc Nhất 2 Ẩn - Toán 10 (SGK Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=HYoB63CYZ-I', videoId: 'HYoB63CYZ-I' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Bất Phương Trình và Hệ BPT Bậc Nhất Hai Ẩn - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=u0Oso1BelZc', videoId: 'u0Oso1BelZc' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 10 | Bài 5  Hệ bất phương trình bậc nhất hai ẩn ( chương trình mới )', url: 'https://www.youtube.com/watch?v=8qlwZX17QcI', videoId: '8qlwZX17QcI' }
      ]
    },
    {
      id: '10-1-b5',
      chapterId: '10-1-c3',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 5. Giá trị lượng giác của một góc từ 0° đến 180°',
      summary: 'Định nghĩa $\\sin, \\cos, \\tan, \\cot$ trên nửa đường tròn đơn vị, góc bù – phụ nhau và bảng giá trị đặc biệt.',
      theory: {
        definition: [
          'Trên nửa đường tròn đơn vị (tâm $O$, bán kính $1$, phía trên trục hoành), lấy $M(x_0; y_0)$ sao cho $\\widehat{xOM} = \\alpha$ ($0^\\circ \\le \\alpha \\le 180^\\circ$). Khi đó: $\\sin\\alpha = y_0$, $\\cos\\alpha = x_0$, $\\tan\\alpha = \\frac{y_0}{x_0}$ ($x_0 \\neq 0$), $\\cot\\alpha = \\frac{x_0}{y_0}$ ($y_0 \\neq 0$).'
        ],
        properties: [
          'Hai góc bù nhau ($0^\\circ < \\alpha < 180^\\circ$): $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$; $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$; $\\tan(180^\\circ - \\alpha) = -\\tan\\alpha$ ($\\alpha \\neq 90^\\circ$); $\\cot(180^\\circ - \\alpha) = -\\cot\\alpha$.',
          'Hai góc phụ nhau: $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$; $\\cos(90^\\circ - \\alpha) = \\sin\\alpha$; $\\tan(90^\\circ - \\alpha) = \\cot\\alpha$; $\\cot(90^\\circ - \\alpha) = \\tan\\alpha$ (khi xác định).',
          'Giá trị đặc biệt: $\\sin 0^\\circ = 0, \\sin 30^\\circ = \\frac{1}{2}, \\sin 45^\\circ = \\frac{\\sqrt{2}}{2}, \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}, \\sin 90^\\circ = 1, \\sin 120^\\circ = \\frac{\\sqrt{3}}{2}, \\sin 135^\\circ = \\frac{\\sqrt{2}}{2}, \\sin 150^\\circ = \\frac{1}{2}, \\sin 180^\\circ = 0$; $\\cos$ tương ứng là $1, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{1}{2}, 0, -\\frac{1}{2}, -\\frac{\\sqrt{2}}{2}, -\\frac{\\sqrt{3}}{2}, -1$.'
        ],
        notes: [
          '$0 \\le \\sin\\alpha \\le 1$ và $-1 \\le \\cos\\alpha \\le 1$ với mọi $\\alpha \\in [0^\\circ; 180^\\circ]$.',
          'Góc tù ($90^\\circ < \\alpha < 180^\\circ$) có $\\cos\\alpha < 0, \\tan\\alpha < 0, \\cot\\alpha < 0$; $\\tan 90^\\circ$ và $\\cot 0^\\circ, \\cot 180^\\circ$ không xác định.'
        ],
        examples: [
          'Ví dụ 1: $\\sin 150^\\circ + \\cos 120^\\circ = \\frac{1}{2} - \\frac{1}{2} = 0$.',
          'Ví dụ 2: Cho $\\sin\\alpha = \\frac{3}{5}$ với $90^\\circ < \\alpha < 180^\\circ$. Vì $\\cos\\alpha < 0$ nên $\\cos\\alpha = -\\sqrt{1 - \\frac{9}{25}} = -\\frac{4}{5}$, suy ra $\\tan\\alpha = -\\frac{3}{4}$.'
        ],
        extension: [
          '$\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\tan\\alpha \\cdot \\cot\\alpha = 1$; $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$; $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$ (khi các biểu thức xác định).'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Giá Trị Lượng Giác của 1 Góc Bất Kì Từ 0 đến 180 (Toán 10 - Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=jE8zCCSYaSs', videoId: 'jE8zCCSYaSs' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Hình 10 : Live 2 : Giá trị lượng giác của góc từ 0 đến 180 độ chương trình mới', url: 'https://www.youtube.com/watch?v=O_YGlmYSS4o', videoId: 'O_YGlmYSS4o' }
      ]
    },
    {
      id: '10-1-b6',
      chapterId: '10-1-c3',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 6. Hệ thức lượng trong tam giác',
      summary: 'Định lí côsin, định lí sin, các công thức diện tích tam giác và giải tam giác.',
      theory: {
        definition: [
          'Trong tam giác $ABC$, kí hiệu $a = BC, b = CA, c = AB$; $p = \\frac{a+b+c}{2}$ là nửa chu vi; $R, r$ lần lượt là bán kính đường tròn ngoại tiếp, nội tiếp; $S$ là diện tích.',
          'Giải tam giác là tìm các cạnh và góc chưa biết của tam giác khi đã biết một số yếu tố.'
        ],
        properties: [
          'Định lí côsin: $a^2 = b^2 + c^2 - 2bc\\cos A$, $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$ (tương tự cho $b^2, c^2$).',
          'Định lí sin: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$.',
          'Công thức diện tích: $S = \\frac{1}{2}bc\\sin A = \\frac{1}{2}ca\\sin B = \\frac{1}{2}ab\\sin C = \\frac{abc}{4R} = pr = \\sqrt{p(p-a)(p-b)(p-c)}$ (công thức Heron).'
        ],
        notes: [
          'Biết hai cạnh và góc xen giữa, hoặc ba cạnh: dùng định lí côsin. Biết một cạnh và hai góc: dùng định lí sin.',
          'Khi tìm góc bằng $\\sin$ có thể có hai trường hợp (góc nhọn hoặc góc tù), cần đối chiếu điều kiện tổng ba góc trong tam giác.'
        ],
        examples: [
          'Ví dụ 1: Với $b = 8, c = 5, A = 60^\\circ$: $a^2 = 64 + 25 - 40 = 49 \\Rightarrow a = 7$; $S = \\frac{1}{2}\\cdot 8 \\cdot 5 \\cdot \\sin 60^\\circ = 10\\sqrt{3}$; $R = \\frac{a}{2\\sin A} = \\frac{7\\sqrt{3}}{3}$.',
          'Ví dụ 2: Tam giác có ba cạnh $13, 14, 15$: $p = 21$, $S = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$, $r = \\frac{S}{p} = 4$.'
        ],
        extension: [
          'Công thức độ dài đường trung tuyến: $m_a^2 = \\frac{2(b^2 + c^2) - a^2}{4}$. Góc $A$ nhọn, vuông, tù tương ứng khi $a^2 < b^2 + c^2$, $a^2 = b^2 + c^2$, $a^2 > b^2 + c^2$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2.  Hệ Thức Lượng Trong Tam Giác - Toán 10  (Full Dạng) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=VB385S07t3o', videoId: 'VB385S07t3o' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: '[Toán 10 - SGK Mới]  Hệ Thức Lượng Trong Tam Giác (P2) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=DhAATIxSyag', videoId: 'DhAATIxSyag' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 10 (Chương trình mới ) | Hệ Thức Lượng Trong Tam Giác Và Giải Tam Giác', url: 'https://www.youtube.com/watch?v=QEn-wQIWFWU', videoId: 'QEn-wQIWFWU' }
      ]
    },
    {
      id: '10-1-b7',
      chapterId: '10-1-c4',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 7. Các khái niệm mở đầu',
      summary: 'Vectơ, độ dài vectơ, giá, vectơ cùng phương – cùng hướng – bằng nhau và vectơ-không.',
      theory: {
        definition: [
          'Vectơ là đoạn thẳng có hướng. Vectơ $\\overrightarrow{AB}$ có điểm đầu $A$, điểm cuối $B$; còn kí hiệu $\\vec{a}, \\vec{b}, \\dots$',
          'Giá của vectơ là đường thẳng đi qua điểm đầu và điểm cuối; độ dài vectơ là khoảng cách giữa điểm đầu và điểm cuối, kí hiệu $|\\overrightarrow{AB}| = AB$.',
          'Hai vectơ cùng phương khi giá của chúng song song hoặc trùng nhau. Hai vectơ bằng nhau khi cùng hướng và cùng độ dài.',
          'Vectơ-không $\\vec{0}$ có điểm đầu trùng điểm cuối, độ dài bằng $0$, cùng phương và cùng hướng với mọi vectơ.'
        ],
        properties: [
          'Ba điểm phân biệt $A, B, C$ thẳng hàng khi và chỉ khi $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương.',
          'Với mỗi điểm $O$ và vectơ $\\vec{a}$, có duy nhất điểm $M$ sao cho $\\overrightarrow{OM} = \\vec{a}$.'
        ],
        notes: [
          '$\\overrightarrow{AB} \\neq \\overrightarrow{BA}$ khi $A \\neq B$. Hai vectơ cùng phương chưa chắc đã cùng hướng.',
          'Tứ giác $ABCD$ (bốn điểm không thẳng hàng) là hình bình hành khi và chỉ khi $\\overrightarrow{AB} = \\overrightarrow{DC}$.'
        ],
        examples: [
          'Ví dụ: Hình bình hành $ABCD$ tâm $O$ có $\\overrightarrow{AB} = \\overrightarrow{DC}$, $\\overrightarrow{AO} = \\overrightarrow{OC}$; hai vectơ $\\overrightarrow{AD}$ và $\\overrightarrow{CB}$ cùng phương nhưng ngược hướng.'
        ],
        extension: [
          'Trong vật lý, các đại lượng như vận tốc, lực, độ dịch chuyển là các mô hình trực quan của vectơ.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Vecto và các khái niệm, định nghĩa - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=zXyDnOHwBf4', videoId: 'zXyDnOHwBf4' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 29/10 : Toán 10:Tổng hợp véc-tơ - chương trình mới( Khái niệm, tổng hiệu, tích vecto với 1 số )', url: 'https://www.youtube.com/watch?v=i4-REPaMzsA', videoId: 'i4-REPaMzsA' }
      ]
    },
    {
      id: '10-1-b8',
      chapterId: '10-1-c4',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 8. Tổng và hiệu của hai vectơ',
      summary: 'Quy tắc ba điểm, quy tắc hình bình hành, quy tắc hiệu, vectơ đối và tính chất trung điểm – trọng tâm.',
      theory: {
        definition: [
          'Lấy $\\overrightarrow{AB} = \\vec{a}$, $\\overrightarrow{BC} = \\vec{b}$ thì tổng $\\vec{a} + \\vec{b} = \\overrightarrow{AC}$.',
          'Vectơ đối của $\\vec{a}$, kí hiệu $-\\vec{a}$, có cùng độ dài và ngược hướng với $\\vec{a}$. Hiệu hai vectơ: $\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})$.'
        ],
        properties: [
          'Giao hoán: $\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$; Kết hợp: $(\\vec{a} + \\vec{b}) + \\vec{c} = \\vec{a} + (\\vec{b} + \\vec{c})$; Cộng với $\\vec{0}$: $\\vec{a} + \\vec{0} = \\vec{a}$.',
          'Quy tắc ba điểm: $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$; Quy tắc hình bình hành: $ABCD$ là hình bình hành $\\Rightarrow \\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$; Quy tắc hiệu: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$.',
          '$I$ là trung điểm $AB \\Leftrightarrow \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$; $G$ là trọng tâm $\\triangle ABC \\Leftrightarrow \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.'
        ],
        notes: [
          'Nói chung $|\\vec{a} + \\vec{b}| \\neq |\\vec{a}| + |\\vec{b}|$; ta có bất đẳng thức $|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$, dấu bằng xảy ra khi hai vectơ cùng hướng hoặc có ít nhất một vectơ bằng $\\vec{0}$.'
        ],
        examples: [
          'Ví dụ 1: Hình vuông $ABCD$ cạnh $a$ có $|\\overrightarrow{AB} + \\overrightarrow{AD}| = |\\overrightarrow{AC}| = a\\sqrt{2}$ và $|\\overrightarrow{AB} - \\overrightarrow{AD}| = |\\overrightarrow{DB}| = a\\sqrt{2}$.',
          'Ví dụ 2: Với bốn điểm $A, B, C, D$ bất kì: $\\overrightarrow{AB} + \\overrightarrow{CD} = (\\overrightarrow{AD} + \\overrightarrow{DB}) + (\\overrightarrow{CB} + \\overrightarrow{BD}) = \\overrightarrow{AD} + \\overrightarrow{CB}$.'
        ],
        extension: [
          'Quy tắc đa giác mở rộng từ quy tắc ba điểm: $\\overrightarrow{A_1A_2} + \\overrightarrow{A_2A_3} + \\dots + \\overrightarrow{A_{n-1}A_n} = \\overrightarrow{A_1A_n}$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Tổng và Hiệu của Hai Vecto - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=RXRXmO44qAw', videoId: 'RXRXmO44qAw' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 10 |  Tổng hợp VecTơ là gì ? Tổng Hiệu Vectơ - Tích 1 số với vectơ ( chương trình mới )', url: 'https://www.youtube.com/watch?v=bB50XFHMRpU', videoId: 'bB50XFHMRpU' }
      ]
    },
    {
      id: '10-1-b9',
      chapterId: '10-1-c4',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 9. Tích của một vectơ với một số',
      summary: 'Tích $k\\vec{a}$, điều kiện cùng phương, ba điểm thẳng hàng và phân tích vectơ.',
      theory: {
        definition: [
          'Với số thực $k \\neq 0$ và vectơ $\\vec{a} \\neq \\vec{0}$, tích $k\\vec{a}$ là một vectơ cùng hướng với $\\vec{a}$ nếu $k > 0$, ngược hướng với $\\vec{a}$ nếu $k < 0$, và có độ dài $|k\\vec{a}| = |k|\\cdot|\\vec{a}|$.',
          'Quy ước: $0\\vec{a} = \\vec{0}$ và $k\\vec{0} = \\vec{0}$.'
        ],
        properties: [
          '$k(\\vec{a} + \\vec{b}) = k\\vec{a} + k\\vec{b}$; $(h + k)\\vec{a} = h\\vec{a} + k\\vec{a}$; $h(k\\vec{a}) = (hk)\\vec{a}$; $1\\vec{a} = \\vec{a}$; $(-1)\\vec{a} = -\\vec{a}$.',
          'Vectơ $\\vec{a}$ cùng phương với $\\vec{b}$ ($\\vec{b} \\neq \\vec{0}$) $\\Leftrightarrow$ tồn tại số $k$ để $\\vec{a} = k\\vec{b}$.',
          'Ba điểm $A, B, C$ phân biệt thẳng hàng $\\Leftrightarrow \\overrightarrow{AB} = k\\overrightarrow{AC}$ với $k \\neq 0$.',
          'Với điểm $M$ bất kì: $I$ là trung điểm $AB \\Rightarrow \\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$; $G$ là trọng tâm $\\triangle ABC \\Rightarrow \\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.',
          'Nếu $\\vec{a}, \\vec{b}$ không cùng phương thì mọi vectơ $\\vec{u}$ đều biểu thị duy nhất dạng $\\vec{u} = x\\vec{a} + y\\vec{b}$.'
        ],
        notes: [
          '$k\\vec{a} = \\vec{0} \\Leftrightarrow k = 0$ hoặc $\\vec{a} = \\vec{0}$.'
        ],
        examples: [
          'Ví dụ: Gọi $M$ là trung điểm $BC$, $G$ là trọng tâm $\\triangle ABC$. Ta có $\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AM} = \\frac{2}{3}\\cdot\\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC}) = \\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}$.'
        ],
        extension: [
          'Hệ thức phân chia đoạn thẳng theo tỉ số $k$ giúp chứng minh đồng quy và thẳng hàng nhanh trong hình học phẳng.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Tích Vecto Với 1 Số (Full Dạng)  - Toán 10 (SGK Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=kbTFOhLc5w0', videoId: 'kbTFOhLc5w0' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 5/11 : Toán 10:Tổng hợp véc-tơ - chương trình mới( tổng hiệu, tích vecto với 1 số phần 2)', url: 'https://www.youtube.com/watch?v=PCK4yJJWjhI', videoId: 'PCK4yJJWjhI' }
      ]
    },
    {
      id: '10-1-b10',
      chapterId: '10-1-c4',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 10. Vectơ trong mặt phẳng tọa độ',
      summary: 'Tọa độ vectơ và tọa độ điểm trong Oxy, biểu thức tọa độ các phép toán và công thức trung điểm – trọng tâm.',
      theory: {
        definition: [
          'Trong mặt phẳng tọa độ $Oxy$ với hai vectơ đơn vị $\\vec{i} = (1;0)$ và $\\vec{j} = (0;1)$: $\\vec{u} = (x;y) \\Leftrightarrow \\vec{u} = x\\vec{i} + y\\vec{j}$.',
          'Tọa độ của điểm $M$ là tọa độ của vectơ $\\overrightarrow{OM}$: $M(x;y) \\Leftrightarrow \\overrightarrow{OM} = (x;y)$.'
        ],
        properties: [
          'Cho $\\vec{u} = (x;y)$, $\\vec{v} = (x\';y\')$, $A(x_A;y_A)$, $B(x_B;y_B)$, $C(x_C;y_C)$:',
          '$\\vec{u} = \\vec{v} \\Leftrightarrow x = x\'$ và $y = y\'$; $\\vec{u} \\pm \\vec{v} = (x \\pm x\'; y \\pm y\')$; $k\\vec{u} = (kx; ky)$.',
          '$\\vec{u}$ cùng phương $\\vec{v}$ ($\\vec{v} \\neq \\vec{0}$) $\\Leftrightarrow$ có số $k$ sao cho $x = kx\', y = ky\'$ $\\Leftrightarrow xy\' - x\'y = 0$.',
          '$\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$; $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$; $|\\vec{u}| = \\sqrt{x^2 + y^2}$.',
          'Trung điểm $AB$: $\\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}\\right)$; Trọng tâm $\\triangle ABC$: $\\left(\\frac{x_A + x_B + x_C}{3}; \\frac{y_A + y_B + y_C}{3}\\right)$.'
        ],
        notes: [
          'Tọa độ vectơ $\\overrightarrow{AB}$ luôn lấy tọa độ điểm cuối $B$ trừ tọa độ điểm đầu $A$.'
        ],
        examples: [
          'Ví dụ: Cho $A(1;2)$, $B(4;6)$, $C(7;-2)$. Khi đó $\\overrightarrow{AB} = (3;4)$, $AB = 5$, trọng tâm $G(4;2)$. Để $ABCD$ là hình bình hành thì $\\overrightarrow{AD} = \\overrightarrow{BC} = (3;-8) \\Rightarrow D(4;-6)$.'
        ],
        extension: [
          'Chuyển bài toán hình học tổng hợp sang tính toán đại số trên tọa độ giúp giải quyết nhanh các bài toán về hình bình hành, thẳng hàng và độ dài.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 5. Vecto trong mặt phẳng tọa độ (Full dạng) - Toán 10 (SKG Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=NgsbqlkYgu8', videoId: 'NgsbqlkYgu8' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 12/11 : Toán 10: Hệ trục tọa độ và tích vô hướng 2 véc tơ', url: 'https://www.youtube.com/watch?v=NbK1KBQp2_o', videoId: 'NbK1KBQp2_o' }
      ]
    },
    {
      id: '10-1-b11',
      chapterId: '10-1-c4',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 11. Tích vô hướng của hai vectơ',
      summary: 'Góc giữa hai vectơ, tích vô hướng, điều kiện vuông góc và biểu thức tọa độ.',
      theory: {
        definition: [
          'Góc giữa hai vectơ khác $\\vec{0}$ là góc $\\widehat{AOB} \\in [0^\\circ; 180^\\circ]$ khi lấy $\\overrightarrow{OA} = \\vec{u}, \\overrightarrow{OB} = \\vec{v}$.',
          'Tích vô hướng của $\\vec{u}$ và $\\vec{v}$ là một số thực: $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos(\\vec{u}, \\vec{v})$. Nếu một trong hai vectơ bằng $\\vec{0}$ thì tích vô hướng bằng $0$.'
        ],
        properties: [
          '$\\vec{u} \\perp \\vec{v} \\Leftrightarrow \\vec{u}\\cdot\\vec{v} = 0$; $\\vec{u}^2 = \\vec{u}\\cdot\\vec{u} = |\\vec{u}|^2$.',
          '$\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}$; $\\vec{u}\\cdot(\\vec{v} + \\vec{w}) = \\vec{u}\\cdot\\vec{v} + \\vec{u}\\cdot\\vec{w}$; $(k\\vec{u})\\cdot\\vec{v} = k(\\vec{u}\\cdot\\vec{v})$.',
          'Với $\\vec{u} = (x;y)$ và $\\vec{v} = (x\';y\')$: $\\vec{u}\\cdot\\vec{v} = xx\' + yy\'$ và $\\cos(\\vec{u}, \\vec{v}) = \\frac{xx\' + yy\'}{\\sqrt{x^2 + y^2}\\sqrt{x\'^2 + y\'^2}}$ (khi $\\vec{u}, \\vec{v} \\neq \\vec{0}$).'
        ],
        notes: [
          'Tích vô hướng là một số, không phải vectơ.',
          'Muốn tính góc giữa hai vectơ phải đưa về chung gốc: trong tam giác đều $ABC$, $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ$, không phải $60^\\circ$.'
        ],
        examples: [
          'Ví dụ 1: Tam giác đều $ABC$ cạnh $a$ có $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\frac{a^2}{2}$ và $\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = -\\frac{a^2}{2}$.',
          'Ví dụ 2: Với $\\vec{u} = (3;1)$ và $\\vec{v} = (2;-1)$: $\\vec{u}\\cdot\\vec{v} = 5$, $\\cos(\\vec{u},\\vec{v}) = \\frac{5}{\\sqrt{10}\\sqrt{5}} = \\frac{\\sqrt{2}}{2}$, vậy góc bằng $45^\\circ$.'
        ],
        extension: [
          'Trong vật lí, công $A$ của lực $\\vec{F}$ làm vật dịch chuyển theo vectơ $\\vec{d}$ được tính bởi $A = \\vec{F}\\cdot\\vec{d}$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 4. Tích Vô Hướng Của Hai Vecto - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=npNRm9lZG30', videoId: 'npNRm9lZG30' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 10| LIVE TÍCH VÔ HƯỚNG HAI VECTƠ VÀ ÔN TẬP VECTƠ TRONG THI CUỐI KÌ', url: 'https://www.youtube.com/watch?v=yTV8z84-v6g', videoId: 'yTV8z84-v6g' }
      ]
    },
    {
      id: '10-1-b12',
      chapterId: '10-1-c5',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 12. Số gần đúng và sai số',
      summary: 'Số gần đúng, sai số tuyệt đối, độ chính xác, sai số tương đối và quy tròn số.',
      theory: {
        definition: [
          'Gọi $\\overline{a}$ là số đúng và $a$ là số gần đúng. Sai số tuyệt đối của $a$ là $\\Delta_a = |\\overline{a} - a|$.',
          'Nếu $\\Delta_a \\le d$ thì viết $\\overline{a} = a \\pm d$, trong đó $d$ là độ chính xác; khi đó $a - d \\le \\overline{a} \\le a + d$.',
          'Sai số tương đối là $\\delta_a = \\frac{\\Delta_a}{|a|}$.'
        ],
        properties: [
          '$\\delta_a \\le \\frac{d}{|a|}$: tỉ số này càng nhỏ thì phép đo hoặc tính toán càng chính xác.',
          'Quy tắc quy tròn số: nếu chữ số ngay sau hàng quy tròn nhỏ hơn $5$ thì giữ nguyên; lớn hơn hoặc bằng $5$ thì cộng thêm $1$ đơn vị vào chữ số hàng quy tròn.',
          'Quy tròn theo độ chính xác $d$: hàng quy tròn là hàng thấp nhất mà $d$ nhỏ hơn $1$ đơn vị của hàng đó.'
        ],
        notes: [
          'Trong thực tế thường không biết chính xác số đúng $\\overline{a}$ nên không tính được trực tiếp $\\Delta_a$, chỉ đánh giá được $\\Delta_a \\le d$.'
        ],
        examples: [
          'Ví dụ 1: Cho $a = 23\\,748\\,023$, $d = 101$. Vì $101 < 1000$ (hàng nghìn) và $101 > 100$ nên quy tròn đến hàng nghìn được $23\\,748\\,000$.',
          'Ví dụ 2: Chiều dài $\\overline{a} = 152 \\pm 0,2\\text{ (m)}$ có $\\delta_a \\le \\frac{0,2}{152} \\approx 0,13\\%$.'
        ],
        extension: [
          'Khi ghi kết quả tính toán gần đúng, cần cân đối giữa độ chính xác của số liệu đầu vào và số chữ số thập phân giữ lại.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Các Số Đặc Trưng Đo Xu Thế Trung Tâm - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=EAn4hY3XHgo', videoId: 'EAn4hY3XHgo' }
      ]
    },
    {
      id: '10-1-b13',
      chapterId: '10-1-c5',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 13. Các số đặc trưng đo xu thế trung tâm',
      summary: 'Số trung bình, trung vị, tứ phân vị và mốt của mẫu số liệu không ghép nhóm.',
      theory: {
        definition: [
          'Số trung bình của mẫu $x_1, x_2, \\dots, x_n$: $\\overline{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}$; với bảng tần số: $\\overline{x} = \\frac{m_1x_1 + \\dots + m_kx_k}{n}$, trong đó $n = m_1 + \\dots + m_k$.',
          'Trung vị $M_e$: sắp xếp mẫu theo thứ tự không giảm; nếu $n$ lẻ thì $M_e$ là giá trị chính giữa, nếu $n$ chẵn thì $M_e$ là trung bình cộng hai giá trị chính giữa.',
          'Tứ phân vị $Q_1, Q_2, Q_3$: chia mẫu đã sắp xếp thành bốn phần đều nhau. $Q_2 = M_e$; $Q_1$ là trung vị nửa bên trái $Q_2$, $Q_3$ là trung vị nửa bên phải (không kể $Q_2$ nếu $n$ lẻ).',
          'Mốt ($M_o$): giá trị xuất hiện với tần số lớn nhất trong mẫu số liệu.'
        ],
        properties: [
          'Các số đặc trưng đo xu thế trung tâm cung cấp đại diện cho vị trí trung tâm của tập dữ liệu.'
        ],
        notes: [
          'Số trung bình bị ảnh hưởng mạnh bởi giá trị quá lớn hoặc quá nhỏ (giá trị ngoại lệ); khi đó nên dùng trung vị.',
          'Một mẫu số liệu có thể không có mốt hoặc có nhiều mốt. Luôn sắp xếp dữ liệu trước khi tìm trung vị và tứ phân vị.'
        ],
        examples: [
          'Ví dụ: Mẫu số liệu $3; 4; 5; 5; 6; 7; 9; 10; 23$ ($n = 9$). Ta có $\\overline{x} = \\frac{72}{9} = 8$; $M_e = 6$; $Q_1 = \\frac{4+5}{2} = 4,5$; $Q_3 = \\frac{9+10}{2} = 9,5$; mốt là $5$.'
        ],
        extension: [
          'So sánh $\\overline{x}$ và $M_e$ giúp nhận biết nhanh độ lệch phân phối của dữ liệu.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Các Số Đặc Trưng Đo Xu Thế Trung Tâm - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=EAn4hY3XHgo', videoId: 'EAn4hY3XHgo' }
      ]
    },
    {
      id: '10-1-b14',
      chapterId: '10-1-c5',
      volumeId: 'toan-10-tap-1',
      title: 'Bài 14. Các số đặc trưng đo độ phân tán',
      summary: 'Khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn và giá trị ngoại lệ.',
      theory: {
        definition: [
          'Khoảng biến thiên: $R = x_{\\max} - x_{\\min}$.',
          'Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1$.',
          'Phương sai: $s^2 = \\frac{(x_1 - \\overline{x})^2 + \\dots + (x_n - \\overline{x})^2}{n}$.',
          'Độ lệch chuẩn: $s = \\sqrt{s^2}$.',
          'Giá trị ngoại lệ: giá trị lớn hơn $Q_3 + 1,5\\Delta_Q$ hoặc nhỏ hơn $Q_1 - 1,5\\Delta_Q$.'
        ],
        properties: [
          'Các số đo độ phân tán càng lớn thì số liệu càng phân tán nhiều.',
          '$\\Delta_Q$ ít bị ảnh hưởng bởi giá trị ngoại lệ hơn khoảng biến thiên $R$.',
          'Công thức tính nhanh phương sai: $s^2 = \\overline{x^2} - (\\overline{x})^2 = \\frac{x_1^2 + \\dots + x_n^2}{n} - (\\overline{x})^2$.'
        ],
        notes: [
          'Độ lệch chuẩn $s$ có cùng đơn vị với số liệu gốc, còn phương sai $s^2$ thì không.',
          'Khi ước lượng từ một mẫu, đôi khi người ta còn dùng phương sai hiệu chỉnh chia cho $n - 1$.'
        ],
        examples: [
          'Ví dụ 1: Mẫu $2; 4; 6; 8; 10$: $\\overline{x} = 6$, $R = 8$, $s^2 = \\frac{16 + 4 + 0 + 4 + 16}{5} = 8$, $s = 2\\sqrt{2} \\approx 2,83$.',
          'Ví dụ 2: Với mẫu ở Bài 13: $\\Delta_Q = 9,5 - 4,5 = 5$; ngưỡng trên $9,5 + 1,5 \\cdot 5 = 17$, nên $23$ là giá trị ngoại lệ.'
        ],
        extension: [
          'Kết hợp biểu đồ hộp (box-plot) với quy tắc $1,5\\Delta_Q$ giúp trực quan hóa độ phân tán và phát hiện điểm bất thường.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Các Số Đặc Trưng Đo Xu Thế Trung Tâm - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=EAn4hY3XHgo', videoId: 'EAn4hY3XHgo' }
      ]
    },

    // ---------- TOÁN 10 – TẬP 2 ----------
    {
      id: '10-2-b15',
      chapterId: '10-2-c6',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 15. Hàm số',
      summary: 'Khái niệm hàm số, tập xác định, đồ thị và tính đồng biến, nghịch biến.',
      theory: {
        definition: [
          'Nếu với mỗi $x$ thuộc tập $D$ có một và chỉ một giá trị $y$ tương ứng thì $y$ là hàm số của $x$. $D$ là tập xác định, tập các giá trị $y$ nhận được là tập giá trị.',
          'Hàm số có thể cho bằng bảng, biểu đồ hoặc công thức. Khi cho bằng công thức $y = f(x)$ mà không nói gì thêm, tập xác định là tập các $x$ làm $f(x)$ có nghĩa.',
          'Đồ thị của hàm số $f$ là tập hợp các điểm $M(x; f(x))$ với $x \\in D$.'
        ],
        properties: [
          'Xét trên khoảng $(a;b)$, với mọi $x_1, x_2 \\in (a;b)$: hàm số đồng biến nếu $x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)$ (đồ thị đi lên từ trái sang phải); nghịch biến nếu $x_1 < x_2 \\Rightarrow f(x_1) > f(x_2)$ (đồ thị đi xuống từ trái sang phải).'
        ],
        notes: [
          'Điều kiện xác định thường gặp: mẫu thức khác $0$, biểu thức dưới căn bậc hai không âm.'
        ],
        examples: [
          'Ví dụ 1: Tập xác định của $y = \\sqrt{2x - 4}$: điều kiện $2x - 4 \\ge 0 \\Leftrightarrow x \\ge 2$, vậy $D = [2; +\\infty)$.',
          'Ví dụ 2: Xét $y = x^2$ trên $(0; +\\infty)$: với $0 < x_1 < x_2$ thì $x_1^2 < x_2^2$ nên hàm số đồng biến trên $(0; +\\infty)$.'
        ],
        extension: [
          'Tính đơn điệu của hàm số là nền tảng để khảo sát sự biến thiên và tìm cực trị, giá trị lớn nhất – nhỏ nhất ở lớp 12.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Hàm Số Và Đồ Thị - Tính Đồng Biến, Nghịch Biến - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=JDG4x1xJffM', videoId: 'JDG4x1xJffM' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 10 | Bài 6: Hàm số và đồ thị hàm số ( chương trình mới )', url: 'https://www.youtube.com/watch?v=JgxzL7zmqrs', videoId: 'JgxzL7zmqrs' }
      ]
    },
    {
      id: '10-2-b16',
      chapterId: '10-2-c6',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 16. Hàm số bậc hai',
      summary: 'Đồ thị parabol, đỉnh, trục đối xứng, tính đơn điệu và giá trị lớn nhất, nhỏ nhất.',
      theory: {
        definition: [
          'Hàm số bậc hai có dạng $y = ax^2 + bx + c$ ($a \\neq 0$), tập xác định $\\mathbb{R}$.'
        ],
        properties: [
          'Đồ thị là một parabol với $\\Delta = b^2 - 4ac$: đỉnh $I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)$, trục đối xứng $x = -\\frac{b}{2a}$.',
          'Cắt trục tung tại $(0;c)$; hoành độ giao điểm với trục hoành là nghiệm của phương trình $ax^2 + bx + c = 0$.',
          'Khi $a > 0$: bề lõm quay lên, đồng biến trên $\\left(-\\frac{b}{2a}; +\\infty\\right)$, nghịch biến trên $\\left(-\\infty; -\\frac{b}{2a}\\right)$, đạt $\\text{GTNN} = -\\frac{\\Delta}{4a}$ tại $x = -\\frac{b}{2a}$.',
          'Khi $a < 0$: bề lõm quay xuống, đồng biến trên $\\left(-\\infty; -\\frac{b}{2a}\\right)$, nghịch biến trên $\\left(-\\frac{b}{2a}; +\\infty\\right)$, đạt $\\text{GTLN} = -\\frac{\\Delta}{4a}$ tại $x = -\\frac{b}{2a}$.'
        ],
        notes: [
          'Khi vẽ đồ thị parabol, lần lượt xác định đỉnh, trục đối xứng, giao điểm với các trục tọa độ rồi lấy thêm điểm đối xứng.'
        ],
        examples: [
          'Ví dụ 1: $y = x^2 - 4x + 3$ có đỉnh $I(2;-1)$, trục đối xứng $x = 2$, cắt $Ox$ tại $x = 1, x = 3$, cắt $Oy$ tại $(0;3)$.',
          'Ví dụ 2: Quả bóng có độ cao $h = -5t^2 + 20t$ (mét, $t$ tính bằng giây): độ cao lớn nhất là $20\\text{ m}$ đạt tại $t = 2\\text{ s}$.'
        ],
        extension: [
          'Bài toán thực tế về quỹ đạo ném, chi phí tối ưu hoặc diện tích lớn nhất thường quy về giá trị đỉnh của parabol có $a < 0$ hoặc $a > 0$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Hàm Số Bậc Hai (Full Dạng) - Toán 10 (SGK Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=60Kg5b_mSZQ', videoId: '60Kg5b_mSZQ' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 16/2 : Toán 10: Tam thức bậc hai + Tổng ôn hàm số 10 trong đề thi GK2 chương trình mới', url: 'https://www.youtube.com/watch?v=woNNMVGU6NM', videoId: 'woNNMVGU6NM' }
      ]
    },
    {
      id: '10-2-b17',
      chapterId: '10-2-c6',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 17. Dấu của tam thức bậc hai',
      summary: 'Định lí về dấu của tam thức bậc hai và giải bất phương trình bậc hai một ẩn.',
      theory: {
        definition: [
          'Tam thức bậc hai (đối với $x$) là biểu thức có dạng $f(x) = ax^2 + bx + c$ ($a \\neq 0$).',
          'Bất phương trình bậc hai một ẩn có dạng $ax^2 + bx + c > 0$ (hoặc $<, \\ge, \\le$) với $a \\neq 0$.'
        ],
        properties: [
          'Nếu $\\Delta < 0$: $f(x)$ cùng dấu với $a$ với mọi $x \\in \\mathbb{R}$.',
          'Nếu $\\Delta = 0$: $f(x)$ cùng dấu với $a$ với mọi $x \\neq -\\frac{b}{2a}$ (và bằng $0$ tại $x = -\\frac{b}{2a}$).',
          'Nếu $\\Delta > 0$, có hai nghiệm $x_1 < x_2$: $f(x)$ trái dấu với $a$ khi $x \\in (x_1; x_2)$, cùng dấu với $a$ khi $x < x_1$ hoặc $x > x_2$.'
        ],
        notes: [
          'Mẹo nhớ khi có hai nghiệm: "trong trái, ngoài cùng". Có thể dùng $\\Delta\' = b\'^2 - ac$ khi $b = 2b\'$.'
        ],
        examples: [
          'Ví dụ 1: Giải $x^2 - 5x + 6 < 0$: hai nghiệm là $2$ và $3$, $a = 1 > 0$ nên tập nghiệm là $S = (2;3)$.',
          'Ví dụ 2: Tìm $m$ để $x^2 + mx + 1 > 0$ với mọi $x$: cần $\\Delta = m^2 - 4 < 0 \\Leftrightarrow -2 < m < 2$.'
        ],
        extension: [
          '$f(x) > 0$ với mọi $x \\in \\mathbb{R} \\Leftrightarrow a > 0$ và $\\Delta < 0$; $f(x) < 0$ với mọi $x \\in \\mathbb{R} \\Leftrightarrow a < 0$ và $\\Delta < 0$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Dấu Của Tam Thức Bậc Hai (Full dạng) - Toán 10 (SGK Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=jVEcTPr0c1U', videoId: 'jVEcTPr0c1U' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bất Phương Trình Bậc Hai (Toán 10) - Full Dạng | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=S7ZCFcOn5E4', videoId: 'S7ZCFcOn5E4' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 16/2 : Toán 10: Tam thức bậc hai + Tổng ôn hàm số 10 trong đề thi GK2 chương trình mới', url: 'https://www.youtube.com/watch?v=woNNMVGU6NM', videoId: 'woNNMVGU6NM' }
      ]
    },
    {
      id: '10-2-b18',
      chapterId: '10-2-c6',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 18. Phương trình quy về phương trình bậc hai',
      summary: 'Giải phương trình dạng $\\sqrt{ax^2+bx+c} = \\sqrt{dx^2+ex+f}$ và $\\sqrt{ax^2+bx+c} = dx+e$.',
      theory: {
        definition: [
          'Gồm các phương trình chứa căn thức bậc hai có thể biến đổi về phương trình bậc hai: Dạng 1: $\\sqrt{ax^2 + bx + c} = \\sqrt{dx^2 + ex + f}$; Dạng 2: $\\sqrt{ax^2 + bx + c} = dx + e$.'
        ],
        properties: [
          'Cách giải cơ bản: bình phương hai vế để khử căn thức, giải phương trình bậc hai nhận được rồi thay ngược lại vào phương trình ban đầu để thử lại.'
        ],
        notes: [
          'Bình phương hai vế có thể sinh ra nghiệm ngoại lai nên bắt buộc phải thử lại (hoặc đặt điều kiện từ đầu).'
        ],
        examples: [
          'Ví dụ 1: $\\sqrt{2x^2 - 3x - 1} = \\sqrt{x^2 - x + 2}$: bình phương hai vế được $x^2 - 2x - 3 = 0 \\Rightarrow x = -1$ hoặc $x = 3$; cả hai đều thỏa mãn.',
          'Ví dụ 2: $\\sqrt{x + 3} = x + 1$: bình phương được $x^2 + x - 2 = 0 \\Rightarrow x = 1$ hoặc $x = -2$; thử lại loại $x = -2$, vậy $S = \\{1\\}$.'
        ],
        extension: [
          'Tương đương trực tiếp: $\\sqrt{A} = \\sqrt{B} \\Leftrightarrow A = B$ và $A \\ge 0$; $\\sqrt{A} = B \\Leftrightarrow B \\ge 0$ và $A = B^2$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Phương Trình Chứa Căn (Toán 10) |  Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=3QOWL4OCV5A', videoId: '3QOWL4OCV5A' }
      ]
    },
    {
      id: '10-2-b19',
      chapterId: '10-2-c7',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 19. Phương trình đường thẳng',
      summary: 'Vectơ pháp tuyến, vectơ chỉ phương, phương trình tổng quát và phương trình tham số của đường thẳng.',
      theory: {
        definition: [
          'Vectơ pháp tuyến của đường thẳng $\\Delta$ là vectơ $\\vec{n} \\neq \\vec{0}$ có giá vuông góc với $\\Delta$.',
          'Vectơ chỉ phương của đường thẳng $\\Delta$ là vectơ $\\vec{u} \\neq \\vec{0}$ có giá song song hoặc trùng với $\\Delta$.'
        ],
        properties: [
          'Đường thẳng đi qua $M(x_0; y_0)$ có vectơ pháp tuyến $\\vec{n} = (a;b)$ ($a^2 + b^2 > 0$) có phương trình tổng quát: $a(x - x_0) + b(y - y_0) = 0$ hay $ax + by + c = 0$.',
          'Đường thẳng đi qua $M(x_0; y_0)$ có vectơ chỉ phương $\\vec{u} = (u;v)$ ($u^2 + v^2 > 0$) có phương trình tham số: $\\begin{cases} x = x_0 + ut \\\\ y = y_0 + vt \\end{cases}$ ($t \\in \\mathbb{R}$).',
          'Nếu $\\vec{n} = (a;b)$ thì có thể chọn $\\vec{u} = (b;-a)$ (và ngược lại).'
        ],
        notes: [
          'Một đường thẳng có vô số vectơ pháp tuyến và vô số vectơ chỉ phương, cùng phương với nhau theo từng loại.'
        ],
        examples: [
          'Ví dụ 1: Đường thẳng qua $A(1;2)$, $\\vec{n} = (3;-4)$: $3(x-1) - 4(y-2) = 0 \\Leftrightarrow 3x - 4y + 5 = 0$.',
          'Ví dụ 2: Đường thẳng qua $A(1;0)$ và $B(3;4)$ có $\\overrightarrow{AB} = (2;4)$, chọn $\\vec{n} = (2;-1)$ được phương trình $2x - y - 2 = 0$.'
        ],
        extension: [
          'Phương trình đường thẳng theo đoạn chắn đi qua $(a;0)$ và $(0;b)$ với $a, b \\neq 0$ là $\\frac{x}{a} + \\frac{y}{b} = 1$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Phương Trình Đường Thẳng (Full Dạng) - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=UwesjjegtKE', videoId: 'UwesjjegtKE' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 4/2 : Toán 10: Phương trình đường thẳng trong mặt phẳng tọa độ ( Hiểu sâu - làm nhanh )', url: 'https://www.youtube.com/watch?v=eiWYgXreyAQ', videoId: 'eiWYgXreyAQ' }
      ]
    },
    {
      id: '10-2-b20',
      chapterId: '10-2-c7',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách',
      summary: 'Xét vị trí tương đối, công thức góc giữa hai đường thẳng và khoảng cách từ điểm đến đường thẳng.',
      theory: {
        definition: [
          'Cho hai đường thẳng $\\Delta_1: a_1x + b_1y + c_1 = 0$ và $\\Delta_2: a_2x + b_2y + c_2 = 0$. Góc giữa hai đường thẳng luôn thuộc $[0^\\circ; 90^\\circ]$.'
        ],
        properties: [
          'Vị trí tương đối thông qua hệ hai phương trình: hệ có $1$ nghiệm $\\Leftrightarrow$ cắt nhau; hệ vô nghiệm $\\Leftrightarrow$ song song; hệ có vô số nghiệm $\\Leftrightarrow$ trùng nhau.',
          'Góc giữa $\\Delta_1$ và $\\Delta_2$: $\\cos\\varphi = \\frac{|a_1a_2 + b_1b_2|}{\\sqrt{a_1^2 + b_1^2}\\sqrt{a_2^2 + b_2^2}}$.',
          'Khoảng cách từ $M(x_0; y_0)$ đến $\\Delta: ax + by + c = 0$: $d(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.'
        ],
        notes: [
          '$\\Delta_1 \\perp \\Delta_2 \\Leftrightarrow a_1a_2 + b_1b_2 = 0$. Phải đưa phương trình về dạng tổng quát trước khi áp dụng công thức.'
        ],
        examples: [
          'Ví dụ 1: $x - 2y + 1 = 0$ và $2x + y - 3 = 0$ vuông góc với nhau (vì $1\\cdot 2 + (-2)\\cdot 1 = 0$) và cắt nhau tại $(1;1)$.',
          'Ví dụ 2: Khoảng cách từ $M(1;2)$ đến $3x + 4y - 1 = 0$ là $\\frac{|3\\cdot 1 + 4\\cdot 2 - 1|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2$.'
        ],
        extension: [
          'Khoảng cách giữa hai đường thẳng song song bằng khoảng cách từ một điểm bất kì trên đường này đến đường kia.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Góc và Khoảng Cách Hình Oxy Toán 10 | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=OtnfwHCgv6A', videoId: 'OtnfwHCgv6A' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Phương Trình Đường Thẳng (Full Dạng) - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=UwesjjegtKE', videoId: 'UwesjjegtKE' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 11/3 Toán 10 : Vị trí tương đối của 2 đường thẳng, góc, khoảng cách và bài toán cực trị', url: 'https://www.youtube.com/watch?v=tmI6-owgLUM', videoId: 'tmI6-owgLUM' }
      ]
    },
    {
      id: '10-2-b21',
      chapterId: '10-2-c7',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 21. Đường tròn trong mặt phẳng tọa độ',
      summary: 'Phương trình đường tròn dạng chính tắc, dạng khai triển và phương trình tiếp tuyến.',
      theory: {
        definition: [
          'Đường tròn tâm $I(a;b)$, bán kính $R > 0$ có phương trình chính tắc: $(x - a)^2 + (y - b)^2 = R^2$.'
        ],
        properties: [
          'Phương trình $x^2 + y^2 - 2ax - 2by + c = 0$ là phương trình đường tròn khi và chỉ khi $a^2 + b^2 - c > 0$; khi đó tâm là $I(a;b)$ và bán kính $R = \\sqrt{a^2 + b^2 - c}$.',
          'Phương trình tiếp tuyến tại điểm $M(x_0; y_0)$ thuộc đường tròn tâm $I(a;b)$: $(a - x_0)(x - x_0) + (b - y_0)(y - y_0) = 0$.'
        ],
        notes: [
          'Đường thẳng $\\Delta$ tiếp xúc với đường tròn $(I; R) \\Leftrightarrow d(I, \\Delta) = R$.',
          'Ở dạng khai triển, hệ số của $x^2$ và $y^2$ phải bằng nhau và không có tích $xy$.'
        ],
        examples: [
          'Ví dụ 1: Đường tròn $x^2 + y^2 - 2x + 4y - 4 = 0$ có tâm $I(1;-2)$ và bán kính $R = \\sqrt{1 + 4 + 4} = 3$.',
          'Ví dụ 2: Tiếp tuyến của đường tròn trên tại $M(4;-2)$ có phương trình $(1-4)(x-4) + (-2+2)(y+2) = 0 \\Leftrightarrow x = 4$.'
        ],
        extension: [
          'Xét vị trí tương đối giữa đường thẳng và đường tròn bằng cách so sánh $d(I, \\Delta)$ với $R$ ($d > R$: không giao; $d = R$: tiếp xúc; $d < R$: cắt tại $2$ điểm).'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Phương Trình Đường Tròn (Full Dạng) - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=mcTc1snXcJI', videoId: 'mcTc1snXcJI' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 16/3 : Toán 10 : Phương trình đường tròn ( chương trình mới)', url: 'https://www.youtube.com/watch?v=pleCHbEfFxY', videoId: 'pleCHbEfFxY' }
      ]
    },
    {
      id: '10-2-b22',
      chapterId: '10-2-c7',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 22. Ba đường conic',
      summary: 'Định nghĩa và phương trình chính tắc của Elip, Hypebol và Parabol.',
      theory: {
        definition: [
          'Elip: tập hợp điểm $M$ sao cho $MF_1 + MF_2 = 2a$, với $F_1F_2 = 2c$ và $a > c > 0$ ($b^2 = a^2 - c^2$).',
          'Hypebol: tập hợp điểm $M$ sao cho $|MF_1 - MF_2| = 2a$, với $F_1F_2 = 2c$ và $c > a > 0$ ($b^2 = c^2 - a^2$).',
          'Parabol: tập hợp điểm cách đều tiêu điểm $F$ và đường chuẩn $\\Delta$ ($F \\notin \\Delta$).'
        ],
        properties: [
          'Elip: $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b > 0$), $c^2 = a^2 - b^2$, tiêu điểm $(\\pm c; 0)$.',
          'Hypebol: $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ ($a, b > 0$), $c^2 = a^2 + b^2$, tiêu điểm $(\\pm c; 0)$.',
          'Parabol: $y^2 = 2px$ ($p > 0$), tiêu điểm $F\\left(\\frac{p}{2}; 0\\right)$, đường chuẩn $x = -\\frac{p}{2}$.'
        ],
        notes: [
          'Phân biệt rõ dấu trừ và hệ thức $c^2$ của elip ($c^2 = a^2 - b^2$) và hypebol ($c^2 = a^2 + b^2$).'
        ],
        examples: [
          'Ví dụ 1: Elip $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ có $c = 4$, tiêu điểm $(\\pm 4; 0)$, $MF_1 + MF_2 = 10$; Hypebol $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ có $c = 5$.',
          'Ví dụ 2: Parabol $y^2 = 8x$ có $p = 4$, tiêu điểm $F(2;0)$ và đường chuẩn $x = -2$.'
        ],
        extension: [
          'Tính chất phản xạ của elip (từ tiêu điểm này sang tiêu điểm kia) và parabol được ứng dụng trong gương phản xạ, đèn pha, chảo thu sóng.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Ba Đường Conic (ELip - Parabol - Hypebol) - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=vvLvg322TJo', videoId: 'vvLvg322TJo' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 25/3 : Toán 10 : Ba đường conic full chương trình mới', url: 'https://www.youtube.com/watch?v=mUwJ9Mjh2X0', videoId: 'mUwJ9Mjh2X0' }
      ]
    },
    {
      id: '10-2-b23',
      chapterId: '10-2-c8',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 23. Quy tắc đếm',
      summary: 'Quy tắc cộng và quy tắc nhân trong bài toán đếm số cách.',
      theory: {
        definition: [
          'Quy tắc cộng: một công việc được hoàn thành bởi một trong hai phương án; phương án 1 có $m$ cách, phương án 2 có $n$ cách (không trùng nhau) thì công việc có $m + n$ cách thực hiện.',
          'Quy tắc nhân: một công việc gồm hai công đoạn liên tiếp; công đoạn 1 có $m$ cách, ứng với mỗi cách đó công đoạn 2 có $n$ cách thì công việc có $m \\cdot n$ cách thực hiện.'
        ],
        properties: [
          'Cả quy tắc cộng và quy tắc nhân đều mở rộng được cho nhiều phương án hoặc nhiều công đoạn liên tiếp.'
        ],
        notes: [
          'Dùng quy tắc cộng khi chia trường hợp loại trừ nhau ("hoặc"), dùng quy tắc nhân khi thực hiện nối tiếp các bước ("và"). Sơ đồ hình cây giúp đếm không sót.'
        ],
        examples: [
          'Ví dụ 1: Có $3$ áo và $4$ quần thì có $3 \\cdot 4 = 12$ cách chọn một bộ quần áo.',
          'Ví dụ 2: Từ các chữ số $0, 1, 2, 3, 4, 5$ lập được $5 \\cdot 5 \\cdot 4 = 100$ số tự nhiên có ba chữ số đôi một khác nhau (chữ số đầu khác $0$).'
        ],
        extension: [
          'Kết hợp quy tắc đếm với phần bù thường dùng cho các bài toán đếm điều kiện "ít nhất một".'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Quy Tắc Cộng và Quy Tắc Nhân (Quy Tắc Đếm) - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=BxeS56wVKxk', videoId: 'BxeS56wVKxk' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 9/2 : Toán 10: Quy tắc đếm phần 1 đang live thì sập ( Ao trình bài toán lập số, đếm số  )', url: 'https://www.youtube.com/watch?v=6G_GCO2Y03g', videoId: '6G_GCO2Y03g' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 9/2 : Toán 10: Quy tắc đếm phần 2 ( Ao trình bài toán lập số, đếm số  )', url: 'https://www.youtube.com/watch?v=JN2t5TBuO4M', videoId: 'JN2t5TBuO4M' }
      ]
    },
    {
      id: '10-2-b24',
      chapterId: '10-2-c8',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 24. Hoán vị, chỉnh hợp và tổ hợp',
      summary: 'Công thức $P_n$, $A_n^k$, $C_n^k$ và các tính chất tổ hợp cơ bản.',
      theory: {
        definition: [
          'Cho tập hợp có $n$ phần tử, quy ước $0! = 1$.',
          'Hoán vị của $n$ phần tử là cách sắp xếp có thứ tự cả $n$ phần tử đó: $P_n = n!$.',
          'Chỉnh hợp chập $k$ của $n$ phần tử ($1 \\le k \\le n$) là lấy $k$ phần tử và sắp xếp có thứ tự: $A_n^k = \\frac{n!}{(n-k)!}$.',
          'Tổ hợp chập $k$ của $n$ phần tử ($0 \\le k \\le n$) là lấy $k$ phần tử không phân biệt thứ tự: $C_n^k = \\frac{n!}{k!(n-k)!}$.'
        ],
        properties: [
          '$C_n^k = C_n^{n-k}$;',
          '$C_n^k = C_{n-1}^{k-1} + C_{n-1}^k$ (với $1 \\le k < n$);',
          '$A_n^k = k! \\cdot C_n^k$.'
        ],
        notes: [
          'Đổi chỗ các phần tử được kết quả khác nhau thì dùng chỉnh hợp/hoán vị; đổi chỗ không tạo ra cách chọn mới thì dùng tổ hợp.'
        ],
        examples: [
          'Ví dụ 1: Xếp $5$ học sinh thành một hàng ngang có $5! = 120$ cách.',
          'Ví dụ 2: Từ $10$ người, chọn ban cán sự gồm lớp trưởng, lớp phó, thủ quỹ có $A_{10}^3 = 720$ cách; chọn một nhóm $3$ người có $C_{10}^3 = 120$ cách.'
        ],
        extension: [
          'Bài toán chia nhóm, chọn người theo giới tính/điều kiện thường kết hợp quy tắc cộng, quy tắc nhân và tổ hợp.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Hoán Vị - Tổ Hợp - Chỉnh Hợp (Full Dạng) - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=SirbiX5PONE', videoId: 'SirbiX5PONE' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 18/2 :Toán 10 : Hoán vị - Chỉnh Hợp- Tổ Hợp chương trình mới', url: 'https://www.youtube.com/watch?v=55xCOvezR7I', videoId: '55xCOvezR7I' }
      ]
    },
    {
      id: '10-2-b25',
      chapterId: '10-2-c8',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 25. Nhị thức Newton',
      summary: 'Khai triển $(a+b)^4$, $(a+b)^5$ và số hạng tổng quát của $(a+b)^n$.',
      theory: {
        definition: [
          'Khai triển nhị thức Newton với số mũ nhỏ: $(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$ và $(a+b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5$.'
        ],
        properties: [
          'Khai triển $(a+b)^n$ có $n + 1$ số hạng; số mũ của $a$ giảm dần từ $n$ về $0$, số mũ của $b$ tăng dần từ $0$ lên $n$, tổng số mũ ở mỗi số hạng bằng $n$.',
          'Số hạng tổng quát trong khai triển $(a+b)^n$ là $C_n^k a^{n-k} b^k$ ($0 \\le k \\le n$).'
        ],
        notes: [
          'Với $(a-b)^n$, viết thành $[a + (-b)]^n$ để dấu của các số hạng đan xen chính xác.',
          'Phân biệt hệ số tổ hợp $C_n^k$ với hệ số đầy đủ của số hạng sau khi đã nhân lũy thừa của hệ số $a, b$.'
        ],
        examples: [
          'Ví dụ 1: $(x+2)^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$.',
          'Ví dụ 2: Hệ số của $x^3$ trong khai triển $(2x-1)^5$ ứng với $n - k = 3 \\Rightarrow k = 2$, bằng $C_5^2 \\cdot 2^3 \\cdot (-1)^2 = 80$.'
        ],
        extension: [
          'Các hệ số $C_n^k$ có thể tra nhanh theo tam giác Pascal.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Nhị Thức Newton (Full Dạng) - Toán 10 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=Z6CPNWTUuvI', videoId: 'Z6CPNWTUuvI' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 9/3 Toán 10: Nhị thức Newton ( từ cơ bản đến nâng cao )', url: 'https://www.youtube.com/watch?v=gmZpvp_Lcyo', videoId: 'gmZpvp_Lcyo' }
      ]
    },
    {
      id: '10-2-b26',
      chapterId: '10-2-c9',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 26. Biến cố và định nghĩa cổ điển của xác suất',
      summary: 'Phép thử ngẫu nhiên, không gian mẫu, biến cố, biến cố đối và công thức xác suất cổ điển.',
      theory: {
        definition: [
          'Phép thử ngẫu nhiên là phép thử không đoán trước được kết quả; không gian mẫu $\\Omega$ là tập hợp tất cả các kết quả có thể xảy ra.',
          'Biến cố $A$ là một tập con của $\\Omega$. Biến cố đối của $A$, kí hiệu $\\overline{A}$, là biến cố "$A$ không xảy ra", gồm các phần tử thuộc $\\Omega$ nhưng không thuộc $A$.',
          'Khi các kết quả của phép thử đồng khả năng: $P(A) = \\frac{n(A)}{n(\\Omega)}$.'
        ],
        properties: [
          '$0 \\le P(A) \\le 1$ với mọi biến cố $A$;',
          '$P(\\Omega) = 1$, $P(\\emptyset) = 0$;',
          '$P(\\overline{A}) = 1 - P(A)$.'
        ],
        notes: [
          'Công thức $P(A) = \\frac{n(A)}{n(\\Omega)}$ chỉ áp dụng khi không gian mẫu hữu hạn và các kết quả đồng khả năng.'
        ],
        examples: [
          'Ví dụ 1: Gieo một con xúc xắc cân đối, xác suất ra mặt có số chấm chẵn là $\\frac{3}{6} = \\frac{1}{2}$.',
          'Ví dụ 2: Gieo hai con xúc xắc cân đối, xác suất tổng số chấm bằng $7$ là $\\frac{6}{36} = \\frac{1}{6}$.'
        ],
        extension: [
          'Theo nguyên lí xác suất bé, một biến cố có xác suất rất nhỏ có thể coi như không xảy ra trong một phép thử.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Xác Suất Của Biến Cố (Toán 11 và Toán 10 Sgk Mới) - Full Dạng | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=7n7sbf7G27c', videoId: '7n7sbf7G27c' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 7/4: Toán 10 : Xác Suất - Try hard 50 câu xác suất chương trình mới', url: 'https://www.youtube.com/watch?v=R5DdJ6dzmCo', videoId: 'R5DdJ6dzmCo' }
      ]
    },
    {
      id: '10-2-b27',
      chapterId: '10-2-c9',
      volumeId: 'toan-10-tap-2',
      title: 'Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển',
      summary: 'Vận dụng sơ đồ hình cây, quy tắc đếm, tổ hợp và biến cố đối để tính xác suất.',
      theory: {
        definition: [
          'Tính xác suất bằng cách xác định rõ không gian mẫu $\\Omega$ và biến cố $A$ rồi tính tỉ số $\\frac{n(A)}{n(\\Omega)}$ bằng các công cụ đếm phù hợp.'
        ],
        properties: [
          'Sơ đồ hình cây: thuận tiện khi phép thử gồm ít bước và số trường hợp không quá lớn.',
          'Quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp: dùng khi số phần tử của $\\Omega$ lớn.',
          'Biến cố đối: đặc biệt hiệu quả với các câu hỏi có cụm từ "ít nhất một".'
        ],
        notes: [
          '$n(A)$ và $n(\\Omega)$ bắt buộc phải được đếm theo cùng một cách (cùng phân biệt thứ tự hoặc cùng không phân biệt thứ tự).'
        ],
        examples: [
          'Ví dụ 1: Hộp có $4$ bi đỏ và $6$ bi xanh, lấy ngẫu nhiên $2$ bi. Xác suất lấy được $2$ bi đỏ là $\\frac{C_4^2}{C_{10}^2} = \\frac{6}{45} = \\frac{2}{15}$.',
          'Ví dụ 2: Tung một đồng xu cân đối $3$ lần. Xác suất có ít nhất một lần xuất hiện mặt ngửa là $1 - \\frac{1}{8} = \\frac{7}{8}$.'
        ],
        extension: [
          'Kiểm tra tính hợp lí của đáp án xác suất luôn nằm trong đoạn $[0; 1]$ và đối chiếu trực tiếp với biến cố đối.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Xác Suất Của Biến Cố (Toán 11 và Toán 10 Sgk Mới) - Full Dạng | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=7n7sbf7G27c', videoId: '7n7sbf7G27c' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Live 7/4: Toán 10 : Xác Suất - Try hard 50 câu xác suất chương trình mới', url: 'https://www.youtube.com/watch?v=R5DdJ6dzmCo', videoId: 'R5DdJ6dzmCo' }
      ]
    },

    // ---------- TOÁN 11 – TẬP 1 ----------
    {
      id: '11-1-b1',
      chapterId: '11-1-c1',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 1. Giá trị lượng giác của góc lượng giác',
      summary: 'Góc lượng giác, đơn vị rađian, đường tròn lượng giác, hệ thức cơ bản và góc liên quan đặc biệt.',
      theory: {
        definition: [
          'Chuyển động quay của tia $Om$ từ tia đầu $Ou$ đến tia cuối $Ov$ tạo thành góc lượng giác $(Ou, Ov)$. Chiều ngược kim đồng hồ là chiều dương, cùng chiều kim đồng hồ là chiều âm.',
          'Đổi đơn vị: $180^\\circ = \\pi\\text{ rad}$, suy ra $1^\\circ = \\frac{\\pi}{180}\\text{ rad}$ và $1\\text{ rad} = \\left(\\frac{180}{\\pi}\\right)^\\circ$.',
          'Trên đường tròn lượng giác tâm $O(0;0)$, bán kính $R = 1$, gốc $A(1;0)$, điểm $M(x;y)$ biểu diễn góc lượng giác số đo $\\alpha$ có: $\\cos\\alpha = x$, $\\sin\\alpha = y$, $\\tan\\alpha = \\frac{y}{x}$ ($x \\neq 0$), $\\cot\\alpha = \\frac{x}{y}$ ($y \\neq 0$).'
        ],
        properties: [
          'Hệ thức Chasles: với ba tia tùy ý $Ou, Ov, Ow$, tồn tại $k \\in \\mathbb{Z}$ sao cho $\\text{sđ}(Ou, Ov) + \\text{sđ}(Ov, Ow) = \\text{sđ}(Ou, Ow) + k360^\\circ$ (hoặc $+ k2\\pi$).',
          'Hệ thức cơ bản: $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\tan\\alpha\\cdot\\cot\\alpha = 1$; $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$; $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$.',
          'Góc liên quan đặc biệt: đối nhau ($\\cos(-\\alpha) = \\cos\\alpha, \\sin(-\\alpha) = -\\sin\\alpha$); bù nhau ($\\sin(\\pi - \\alpha) = \\sin\\alpha, \\cos(\\pi - \\alpha) = -\\cos\\alpha$); phụ nhau ($\\sin(\\frac{\\pi}{2} - \\alpha) = \\cos\\alpha, \\cos(\\frac{\\pi}{2} - \\alpha) = \\sin\\alpha$); hơn kém $\\pi$ ($\\sin(\\alpha + \\pi) = -\\sin\\alpha, \\cos(\\alpha + \\pi) = -\\cos\\alpha, \\tan(\\alpha + \\pi) = \\tan\\alpha, \\cot(\\alpha + \\pi) = \\cot\\alpha$).'
        ],
        notes: [
          'Xác định đúng góc phần tư của $\\alpha$ trước khi lấy dấu căn bậc hai: I (tất cả dương), II ($\\sin$ dương), III ($\\tan, \\cot$ dương), IV ($\\cos$ dương).'
        ],
        examples: [
          'Ví dụ 1: $135^\\circ = 135 \\cdot \\frac{\\pi}{180} = \\frac{3\\pi}{4}\\text{ rad}$; $-\\frac{5\\pi}{6}\\text{ rad} = -\\frac{5}{6}\\cdot 180^\\circ = -150^\\circ$.',
          'Ví dụ 2: Cho $\\sin\\alpha = \\frac{3}{5}$ và $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư II) nên $\\cos\\alpha = -\\sqrt{1 - \\frac{9}{25}} = -\\frac{4}{5}$, suy ra $\\tan\\alpha = -\\frac{3}{4}$.'
        ],
        extension: [
          'Độ dài cung tròn bán kính $R$ có số đo $\\alpha$ (rađian) là $l = R|\\alpha|$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1.1 Góc Lượng Giác - Biểu Diễn Góc Lượng Giác (Toán 11) | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=2mUDiNbhePc', videoId: '2mUDiNbhePc' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1.2 Giá Trị Lượng Giác của Góc Lượng Giác (Toán 11 - Sgk Mới ) - Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=HASSGfzkLCc', videoId: 'HASSGfzkLCc' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Đại số 11 | Bài 1 : Góc Lượng Giác ( chương trình mới )', url: 'https://www.youtube.com/watch?v=xn9t9M6Ye2A', videoId: 'xn9t9M6Ye2A' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Đại số 11| Bài 2 : Giá trị Lượng Giác Sin Cos Tan- Bản chất sin cos tan là gì( chương trình mới )', url: 'https://www.youtube.com/watch?v=rHsfRnhF1tE', videoId: 'rHsfRnhF1tE' }
      ]
    },
    {
      id: '11-1-b2',
      chapterId: '11-1-c1',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 2. Công thức lượng giác',
      summary: 'Công thức cộng, công thức nhân đôi, hạ bậc, biến đổi tích thành tổng và tổng thành tích.',
      theory: {
        definition: [
          'Các công thức lượng giác liên hệ giá trị lượng giác của tổng, hiệu, góc nhân đôi, góc chia đôi và biến đổi tích – tổng.'
        ],
        properties: [
          'Công thức cộng: $\\cos(a-b) = \\cos a\\cos b + \\sin a\\sin b$; $\\cos(a+b) = \\cos a\\cos b - \\sin a\\sin b$; $\\sin(a-b) = \\sin a\\cos b - \\cos a\\sin b$; $\\sin(a+b) = \\sin a\\cos b + \\cos a\\sin b$; $\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a\\tan b}$.',
          'Nhân đôi và hạ bậc: $\\sin 2a = 2\\sin a\\cos a$; $\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$; $\\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a}$; $\\cos^2 a = \\frac{1 + \\cos 2a}{2}$; $\\sin^2 a = \\frac{1 - \\cos 2a}{2}$.',
          'Tích thành tổng: $\\cos a\\cos b = \\frac{1}{2}[\\cos(a-b) + \\cos(a+b)]$; $\\sin a\\sin b = \\frac{1}{2}[\\cos(a-b) - \\cos(a+b)]$; $\\sin a\\cos b = \\frac{1}{2}[\\sin(a-b) + \\sin(a+b)]$.',
          'Tổng thành tích: $\\cos u + \\cos v = 2\\cos\\frac{u+v}{2}\\cos\\frac{u-v}{2}$; $\\cos u - \\cos v = -2\\sin\\frac{u+v}{2}\\sin\\frac{u-v}{2}$; $\\sin u + \\sin v = 2\\sin\\frac{u+v}{2}\\cos\\frac{u-v}{2}$; $\\sin u - \\sin v = 2\\cos\\frac{u+v}{2}\\sin\\frac{u-v}{2}$.'
        ],
        notes: [
          'Chú ý dấu trừ đứng trước trong công thức $\\cos u - \\cos v = -2\\sin\\frac{u+v}{2}\\sin\\frac{u-v}{2}$.'
        ],
        examples: [
          'Ví dụ 1: $\\cos 75^\\circ = \\cos(45^\\circ + 30^\\circ) = \\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$.',
          'Ví dụ 2: Rút gọn $A = \\frac{\\sin 3x + \\sin x}{\\cos 3x + \\cos x} = \\frac{2\\sin 2x\\cos x}{2\\cos 2x\\cos x} = \\tan 2x$ (với $\\cos 2x \\neq 0, \\cos x \\neq 0$).'
        ],
        extension: [
          'Công thức hữu ích: $\\sin a \\pm \\cos a = \\sqrt{2}\\sin\\left(a \\pm \\frac{\\pi}{4}\\right)$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Công Thức Lượng Giác -Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=o8mUeJetUqo', videoId: 'o8mUeJetUqo' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Đại số 11 : Live 1 : Góc Lượng Giác và Đường Tròn Lượng Giác ( chương trình mới )', url: 'https://www.youtube.com/watch?v=2Ehx5xRpqEw', videoId: '2Ehx5xRpqEw' }
      ]
    },
    {
      id: '11-1-b3',
      chapterId: '11-1-c1',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 3. Hàm số lượng giác',
      summary: 'Hàm số chẵn, lẻ, tuần hoàn, tập xác định, tập giá trị và chu kì của $y = \\sin x, \\cos x, \\tan x, \\cot x$.',
      theory: {
        definition: [
          'Hàm số có tập xác định $D$ đối xứng ($x \\in D \\Rightarrow -x \\in D$) là hàm chẵn nếu $f(-x) = f(x)$ (đồ thị đối xứng qua $Oy$), là hàm lẻ nếu $f(-x) = -f(x)$ (đồ thị đối xứng qua gốc $O$).',
          'Hàm số $y = f(x)$ tuần hoàn nếu tồn tại số $T \\neq 0$ sao cho với mọi $x \\in D$, $x \\pm T \\in D$ và $f(x + T) = f(x)$. Số dương $T$ nhỏ nhất (nếu có) là chu kì.'
        ],
        properties: [
          '$y = \\sin x$: TXĐ $\\mathbb{R}$, TGT $[-1; 1]$, hàm lẻ, chu kì $2\\pi$.',
          '$y = \\cos x$: TXĐ $\\mathbb{R}$, TGT $[-1; 1]$, hàm chẵn, chu kì $2\\pi$.',
          '$y = \\tan x$: TXĐ $\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi\\right\\}$, TGT $\\mathbb{R}$, hàm lẻ, chu kì $\\pi$.',
          '$y = \\cot x$: TXĐ $\\mathbb{R} \\setminus \\{k\\pi\\}$, TGT $\\mathbb{R}$, hàm lẻ, chu kì $\\pi$.'
        ],
        notes: [
          'Hàm $y = \\sin(\\omega x + \\varphi)$ và $y = \\cos(\\omega x + \\varphi)$ ($\\omega \\neq 0$) có chu kì $T = \\frac{2\\pi}{|\\omega|}$; hàm $y = \\tan(\\omega x + \\varphi)$ và $y = \\cot(\\omega x + \\varphi)$ có chu kì $T = \\frac{\\pi}{|\\omega|}$.'
        ],
        examples: [
          'Ví dụ 1: Hàm số $y = \\tan\\left(2x - \\frac{\\pi}{3}\\right)$ xác định khi $2x - \\frac{\\pi}{3} \\neq \\frac{\\pi}{2} + k\\pi \\Leftrightarrow x \\neq \\frac{5\\pi}{12} + \\frac{k\\pi}{2}$ ($k \\in \\mathbb{Z}$).',
          'Ví dụ 2: Với $y = 3\\sin x - 2$: vì $-1 \\le \\sin x \\le 1$ nên $-5 \\le y \\le 1$, suy ra $\\max y = 1$ (khi $\\sin x = 1$) và $\\min y = -5$ (khi $\\sin x = -1$).'
        ],
        extension: [
          'Sử dụng tính bị chặn của $\\sin x, \\cos x$ giúp đánh giá nhanh giá trị lớn nhất – nhỏ nhất của biểu thức lượng giác bậc nhất.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Hàm Số Lượng Giác và Vẽ Đồ Thị - Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=lA5r8JXiOFk', videoId: 'lA5r8JXiOFk' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 11 : Live  : TỔNG HỢP HÀM SỐ LƯỢNG GIÁC PHƯƠNG TRÌNH LƯỢNG GIÁC ÔN THI GIỮA KÌ 1', url: 'https://www.youtube.com/watch?v=sPfBFbu4LT4', videoId: 'sPfBFbu4LT4' }
      ]
    },
    {
      id: '11-1-b4',
      chapterId: '11-1-c1',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 4. Phương trình lượng giác cơ bản',
      summary: 'Công thức nghiệm của phương trình $\\sin x = m$, $\\cos x = m$, $\\tan x = m$, $\\cot x = m$ và các trường hợp đặc biệt.',
      theory: {
        definition: [
          'Các phương trình lượng giác cơ bản gồm $\\sin x = m$, $\\cos x = m$, $\\tan x = m$, $\\cot x = m$ với $m \\in \\mathbb{R}$.'
        ],
        properties: [
          '$\\sin x = m$: vô nghiệm nếu $|m| > 1$. Với $|m| \\le 1$, chọn $\\alpha$ sao cho $\\sin\\alpha = m$, nghiệm là $x = \\alpha + k2\\pi$ hoặc $x = \\pi - \\alpha + k2\\pi$ ($k \\in \\mathbb{Z}$).',
          '$\\cos x = m$: vô nghiệm nếu $|m| > 1$. Với $|m| \\le 1$, chọn $\\alpha$ sao cho $\\cos\\alpha = m$, nghiệm là $x = \\pm\\alpha + k2\\pi$ ($k \\in \\mathbb{Z}$).',
          '$\\tan x = m$: có nghiệm với mọi $m \\in \\mathbb{R}$; chọn $\\alpha$ sao cho $\\tan\\alpha = m$, nghiệm là $x = \\alpha + k\\pi$ ($k \\in \\mathbb{Z}$).',
          '$\\cot x = m$: có nghiệm với mọi $m \\in \\mathbb{R}$; chọn $\\alpha$ sao cho $\\cot\\alpha = m$, nghiệm là $x = \\alpha + k\\pi$ ($k \\in \\mathbb{Z}$).'
        ],
        notes: [
          'Các trường hợp đặc biệt: $\\sin x = 0 \\Leftrightarrow x = k\\pi$; $\\sin x = 1 \\Leftrightarrow x = \\frac{\\pi}{2} + k2\\pi$; $\\sin x = -1 \\Leftrightarrow x = -\\frac{\\pi}{2} + k2\\pi$; $\\cos x = 0 \\Leftrightarrow x = \\frac{\\pi}{2} + k\\pi$; $\\cos x = 1 \\Leftrightarrow x = k2\\pi$; $\\cos x = -1 \\Leftrightarrow x = \\pi + k2\\pi$.',
          'Không trộn lẫn đơn vị độ và rađian trong cùng một công thức nghiệm.'
        ],
        examples: [
          'Ví dụ 1: $\\sin 2x = \\frac{\\sqrt{3}}{2} = \\sin\\frac{\\pi}{3} \\Leftrightarrow 2x = \\frac{\\pi}{3} + k2\\pi$ hoặc $2x = \\frac{2\\pi}{3} + k2\\pi \\Rightarrow x = \\frac{\\pi}{6} + k\\pi$ hoặc $x = \\frac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$).',
          'Ví dụ 2: $\\cos\\left(x - \\frac{\\pi}{4}\\right) = -\\frac{1}{2} = \\cos\\frac{2\\pi}{3} \\Leftrightarrow x - \\frac{\\pi}{4} = \\pm\\frac{2\\pi}{3} + k2\\pi \\Rightarrow x = \\frac{11\\pi}{12} + k2\\pi$ hoặc $x = -\\frac{5\\pi}{12} + k2\\pi$ ($k \\in \\mathbb{Z}$).'
        ],
        extension: [
          'Khi giải bài toán có điều kiện nghiệm thuộc một khoảng hoặc đoạn cho trước, dùng bất đẳng thức với $k \\in \\mathbb{Z}$ để tìm số nghiệm.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 4. Phương Trình Lượng Giác Cơ Bản - Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=updNBYF5MVA', videoId: 'updNBYF5MVA' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 11 : Live  : TỔNG HỢP HÀM SỐ LƯỢNG GIÁC PHƯƠNG TRÌNH LƯỢNG GIÁC ÔN THI GIỮA KÌ 1', url: 'https://www.youtube.com/watch?v=sPfBFbu4LT4', videoId: 'sPfBFbu4LT4' }
      ]
    },
    {
      id: '11-1-b5',
      chapterId: '11-1-c2',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 5. Dãy số',
      summary: 'Khái niệm dãy số, dãy số tăng/giảm và dãy số bị chặn.',
      theory: {
        definition: [
          'Mỗi hàm số $u$ xác định trên tập số nguyên dương $\\mathbb{N}^*$ được gọi là một dãy số vô hạn, kí hiệu $(u_n)$ với $u_n = u(n)$. Hàm số xác định trên $\\{1; 2; \\dots; m\\}$ gọi là dãy số hữu hạn.'
        ],
        properties: [
          'Dãy $(u_n)$ tăng nếu $u_{n+1} > u_n$ với mọi $n \\in \\mathbb{N}^*$; giảm nếu $u_{n+1} < u_n$ với mọi $n \\in \\mathbb{N}^*$.',
          'Dãy $(u_n)$ bị chặn trên nếu tồn tại số $M$ sao cho $u_n \\le M$ ($\\forall n \\in \\mathbb{N}^*$); bị chặn dưới nếu tồn tại số $m$ sao cho $u_n \\ge m$ ($\\forall n \\in \\mathbb{N}^*$); bị chặn nếu vừa bị chặn trên vừa bị chặn dưới.'
        ],
        notes: [
          'Để xét tính tăng/giảm, thường xét hiệu $u_{n+1} - u_n$ (hoặc so sánh tỉ số $\\frac{u_{n+1}}{u_n}$ với $1$ khi $u_n > 0$ với mọi $n$).'
        ],
        examples: [
          'Ví dụ 1: Dãy $u_n = 3n - 2$ có $u_{n+1} - u_n = [3(n+1)-2] - (3n-2) = 3 > 0$ với mọi $n \\in \\mathbb{N}^*$ nên là dãy số tăng.',
          'Ví dụ 2: Dãy $u_n = \\frac{n}{n+1}$ thỏa mãn $0 < \\frac{n}{n+1} < 1$ với mọi $n \\in \\mathbb{N}^*$ nên bị chặn.'
        ],
        extension: [
          'Dãy số có thể cho bằng công thức số hạng tổng quát, bằng phương pháp mô tả hoặc bằng hệ thức truy hồi.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Dãy Số - Dãy Số Tăng, Giảm - Dãy Số Bị Chặn (Toán 11-  Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=ko6QriFQfEk', videoId: 'ko6QriFQfEk' }
      ]
    },
    {
      id: '11-1-b6',
      chapterId: '11-1-c2',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 6. Cấp số cộng',
      summary: 'Công sai, số hạng tổng quát, tính chất ba số hạng liên tiếp và tổng $n$ số hạng đầu của cấp số cộng.',
      theory: {
        definition: [
          'Cấp số cộng là dãy số $(u_n)$ trong đó kể từ số hạng thứ hai, mỗi số hạng đều bằng số hạng đứng ngay trước nó cộng với một số không đổi $d$ (công sai): $u_n = u_{n-1} + d$ ($n \\ge 2$).'
        ],
        properties: [
          'Số hạng tổng quát: $u_n = u_1 + (n - 1)d$ ($n \\ge 2$).',
          'Tính chất các số hạng: $u_k = \\frac{u_{k-1} + u_{k+1}}{2}$ ($k \\ge 2$).',
          'Tổng $n$ số hạng đầu: $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n - 1)d]}{2}$.'
        ],
        notes: [
          'Khi $d = 0$, cấp số cộng là dãy số không đổi. Ba số $a, b, c$ theo thứ tự lập thành cấp số cộng khi và chỉ khi $a + c = 2b$.'
        ],
        examples: [
          'Ví dụ 1: Cho cấp số cộng có $u_1 = 4, d = -3$: $u_{10} = 4 + 9(-3) = -23$ và $S_{10} = \\frac{10(4 - 23)}{2} = -95$.',
          'Ví dụ 2: Để $2x - 1, x + 3, 4x + 1$ lập thành cấp số cộng thì $(2x-1) + (4x+1) = 2(x+3) \\Leftrightarrow 6x = 2x + 6 \\Leftrightarrow x = \\frac{3}{2}$.'
        ],
        extension: [
          'Trong dãy số cách đều, số hạng chính giữa của một khối lẻ số hạng luôn bằng trung bình cộng của hai số hạng cách đều nó.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Toán 11 - Cấp Số Cộng (Full Dạng - SGK Mới ) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=Bx1hgpLddtE', videoId: 'Bx1hgpLddtE' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 11 | Live : Cấp số cộng, cấp số nhân và hình không gian cơ bản GK1 ( chương trình mới )', url: 'https://www.youtube.com/watch?v=rPFM9pP2XZA', videoId: 'rPFM9pP2XZA' }
      ]
    },
    {
      id: '11-1-b7',
      chapterId: '11-1-c2',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 7. Cấp số nhân',
      summary: 'Công bội, số hạng tổng quát, tính chất ba số hạng liên tiếp và tổng $n$ số hạng đầu của cấp số nhân.',
      theory: {
        definition: [
          'Cấp số nhân là dãy số $(u_n)$ trong đó kể từ số hạng thứ hai, mỗi số hạng đều là tích của số hạng đứng ngay trước nó với một số không đổi $q$ (công bội): $u_n = u_{n-1} \\cdot q$ ($n \\ge 2$).'
        ],
        properties: [
          'Số hạng tổng quát: $u_n = u_1 \\cdot q^{n-1}$ ($n \\ge 2$).',
          'Tính chất các số hạng: $u_k^2 = u_{k-1} \\cdot u_{k+1}$ ($k \\ge 2$).',
          'Tổng $n$ số hạng đầu: nếu $q \\neq 1$ thì $S_n = \\frac{u_1(1 - q^n)}{1 - q}$; nếu $q = 1$ thì $S_n = n u_1$.'
        ],
        notes: [
          'Luôn kiểm tra trường hợp $q = 1$ trước khi dùng công thức chia cho $1 - q$. Khi giải hệ về cấp số nhân có thể xuất hiện hai giá trị $q$ trái dấu.'
        ],
        examples: [
          'Ví dụ 1: Cấp số nhân có $u_1 = 2, q = 3$: $u_5 = 2 \\cdot 3^4 = 162$; $S_5 = \\frac{2(1 - 3^5)}{1 - 3} = 242$.',
          'Ví dụ 2: Cấp số nhân có $u_2 = 6, u_5 = 48$: $\\frac{u_5}{u_2} = q^3 = 8 \\Rightarrow q = 2$, suy ra $u_1 = \\frac{6}{2} = 3$.'
        ],
        extension: [
          'Bài toán tăng trưởng đều theo phần trăm qua từng chu kì thường gắn với cấp số nhân có công bội $q = 1 + r$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Cấp Số Nhân (Toán 11) | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=GV40xpC56Ts', videoId: 'GV40xpC56Ts' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Cấp Số Cộng và Cấp Số Nhân Trong Đề Thi  (Toán 11) | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=NPGtGOx3xe8', videoId: 'NPGtGOx3xe8' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 11 | Live : Cấp số cộng, cấp số nhân và hình không gian cơ bản GK1 ( chương trình mới )', url: 'https://www.youtube.com/watch?v=rPFM9pP2XZA', videoId: 'rPFM9pP2XZA' }
      ]
    },
    {
      id: '11-1-b8',
      chapterId: '11-1-c3',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 8. Mẫu số liệu ghép nhóm',
      summary: 'Khái niệm bảng tần số ghép nhóm, đầu mút, độ dài nhóm và giá trị đại diện.',
      theory: {
        definition: [
          'Mẫu số liệu ghép nhóm là mẫu số liệu được cho dưới dạng bảng tần số của các nhóm số liệu, mỗi nhóm thường có dạng nửa khoảng $[a_i; a_{i+1})$ ($a_i$ là đầu mút trái, $a_{i+1}$ là đầu mút phải).',
          'Độ dài nhóm $[a_i; a_{i+1})$ là $a_{i+1} - a_i$; giá trị đại diện của nhóm là $c_i = \\frac{a_i + a_{i+1}}{2}$.'
        ],
        properties: [
          'Tổng tần số của tất cả các nhóm bằng cỡ mẫu $n = m_1 + m_2 + \\dots + m_k$.'
        ],
        notes: [
          'Khi ghép một mẫu số liệu không ghép nhóm thành $k$ nhóm có độ dài bằng nhau, thường chọn $a_1 \\le \\min$, $a_{k+1} > \\max$ và độ dài nhóm $L > \\frac{\\max - \\min}{k}$; riêng nhóm cuối cùng có thể lấy đoạn $[a_k; a_{k+1}]$ để chứa giá trị lớn nhất.'
        ],
        examples: [
          'Ví dụ: Cho nhóm $[150; 156)$ có tần số $n_1 = 7$: độ dài nhóm là $156 - 150 = 6$ và giá trị đại diện là $c_1 = \\frac{150 + 156}{2} = 153$.'
        ],
        extension: [
          'Ghép nhóm giúp tóm lược các tập dữ liệu lớn và tính nhanh các tham số đặc trưng xấp xỉ.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Mẫu Số Liệu Ghép Nhóm và Các Số Đặc Trưng Đo Xu Thế Trung Tâm - Toán 11 (Sgk Mới)', url: 'https://www.youtube.com/watch?v=Z2ssSY4atIA', videoId: 'Z2ssSY4atIA' }
      ]
    },
    {
      id: '11-1-b9',
      chapterId: '11-1-c3',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 9. Các số đặc trưng đo xu thế trung tâm',
      summary: 'Số trung bình, trung vị, tứ phân vị và mốt của mẫu số liệu ghép nhóm.',
      theory: {
        definition: [
          'Với mẫu số liệu ghép nhóm gồm $k$ nhóm, cỡ mẫu $n = m_1 + m_2 + \\dots + m_k$, giá trị đại diện nhóm $i$ là $x_i$ và tần số là $m_i$: số trung bình là $\\overline{x} = \\frac{m_1x_1 + m_2x_2 + \\dots + m_kx_k}{n}$.'
        ],
        properties: [
          'Trung vị $M_e$: gọi nhóm $p$ là nhóm đầu tiên có tần số tích lũy $\\ge \\frac{n}{2}$, nhóm $[a_p; a_{p+1})$ có tần số $m_p$ và tần số tích lũy các nhóm trước đó là $cf_{p-1}$ ($cf_0 = 0$), khi đó $M_e = a_p + \\frac{\\frac{n}{2} - cf_{p-1}}{m_p}\\cdot(a_{p+1} - a_p)$.',
          'Tứ phân vị $Q_1, Q_2, Q_3$: $Q_2 = M_e$; với $r \\in \\{1; 3\\}$, tìm nhóm đầu tiên có tần số tích lũy $\\ge \\frac{rn}{4}$ rồi tính $Q_r = a_p + \\frac{\\frac{rn}{4} - cf_{p-1}}{m_p}\\cdot(a_{p+1} - a_p)$.',
          'Mốt $M_o$: gọi nhóm $j$ là nhóm có tần số lớn nhất $m_j$, nhóm $[a_j; a_{j+1})$ (quy ước $m_0 = m_{k+1} = 0$), khi đó $M_o = a_j + \\frac{m_j - m_{j-1}}{(m_j - m_{j-1}) + (m_j - m_{j+1})}\\cdot(a_{j+1} - a_j)$.'
        ],
        notes: [
          'Các số đặc trưng của mẫu ghép nhóm chỉ là giá trị xấp xỉ cho các số đặc trưng của mẫu gốc. Khi có giá trị ngoại lệ quá lớn hoặc quá nhỏ, trung vị phản ánh xu thế trung tâm ổn định hơn số trung bình.'
        ],
        examples: [
          'Ví dụ: Thời gian tự học (phút/ngày) của $20$ học sinh: $[30;40)$ có $4$, $[40;50)$ có $10$, $[50;60)$ có $6$. Giá trị đại diện là $35, 45, 55$ nên $\\overline{x} = \\frac{4\\cdot 35 + 10\\cdot 45 + 6\\cdot 55}{20} = 46$ (phút); $\\frac{n}{2} = 10$, nhóm chứa $M_e$ là $[40;50)$ ($cf_1 = 4, m_2 = 10$) nên $M_e = 40 + \\frac{10 - 4}{10}\\cdot 10 = 46$ (phút).'
        ],
        extension: [
          'Việc lập cột tần số tích lũy giúp xác định nhóm chứa $Q_1, M_e, Q_3$ nhanh và tránh nhầm lẫn.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Mẫu Số Liệu Ghép Nhóm và Các Số Đặc Trưng Đo Xu Thế Trung Tâm - Toán 11 (Sgk Mới)', url: 'https://www.youtube.com/watch?v=Z2ssSY4atIA', videoId: 'Z2ssSY4atIA' }
      ]
    },
    {
      id: '11-1-b10',
      chapterId: '11-1-c4',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 10. Đường thẳng và mặt phẳng trong không gian',
      summary: 'Tính chất thừa nhận, cách xác định mặt phẳng và hình chóp, hình tứ diện.',
      theory: {
        definition: [
          'Có một và chỉ một đường thẳng đi qua hai điểm phân biệt; có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng; tồn tại bốn điểm không cùng thuộc một mặt phẳng.'
        ],
        properties: [
          'Nếu hai mặt phẳng phân biệt có một điểm chung thì chúng có một đường thẳng chung duy nhất chứa tất cả các điểm chung của hai mặt phẳng đó (gọi là giao tuyến).',
          'Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó.',
          'Ba cách xác định mặt phẳng: (1) qua ba điểm không thẳng hàng; (2) qua một đường thẳng và một điểm không thuộc nó; (3) qua hai đường thẳng cắt nhau.'
        ],
        notes: [
          'Hình chóp $S.A_1A_2\\dots A_n$ có đáy là đa giác $n$ cạnh và $n$ mặt bên là các tam giác chung đỉnh $S$; hình tứ diện $ABCD$ là hình chóp tam giác.'
        ],
        examples: [
          'Ví dụ: Cho hình chóp $S.ABCD$ có đáy $ABCD$ là tứ giác lồi ($AB$ cắt $CD$ tại $E$). Điểm $S$ là điểm chung thứ nhất, $E \\in AB \\cap CD$ là điểm chung thứ hai của $(SAB)$ và $(SCD)$, vậy $(SAB) \\cap (SCD) = SE$.'
        ],
        extension: [
          'Muốn tìm giao tuyến của hai mặt phẳng, hãy tìm hai điểm chung phân biệt của chúng.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Hình Học - Bài 1. Đường Thẳng và Mặt Phẳng Trong Không Gian - Toán 11 (Sgk Mới)', url: 'https://www.youtube.com/watch?v=Gv3TsSuU1tw', videoId: 'Gv3TsSuU1tw' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Hình 11 : Live 2 : Điểm, đường thẳng và mặt phẳng trong không gian ( Giao tuyến )', url: 'https://www.youtube.com/watch?v=zl7QeMvfPQY', videoId: 'zl7QeMvfPQY' }
      ]
    },
    {
      id: '11-1-b11',
      chapterId: '11-1-c4',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 11. Hai đường thẳng song song',
      summary: 'Vị trí tương đối của hai đường thẳng trong không gian, định lí giao tuyến ba mặt phẳng và tính bắc cầu.',
      theory: {
        definition: [
          'Hai đường thẳng gọi là song song nếu chúng cùng nằm trong một mặt phẳng và không có điểm chung.',
          'Hai đường thẳng gọi là chéo nhau nếu chúng không cùng nằm trong bất kì mặt phẳng nào.'
        ],
        properties: [
          'Qua một điểm không nằm trên đường thẳng $a$, có một và chỉ một đường thẳng song song với $a$.',
          'Định lí về giao tuyến của ba mặt phẳng: nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến ấy hoặc đồng quy hoặc đôi một song song.',
          'Tính chất bắc cầu: hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.'
        ],
        notes: [
          'Hai đường thẳng không có điểm chung trong không gian chưa chắc đã song song (chúng có thể chéo nhau).'
        ],
        examples: [
          'Ví dụ: Hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Hai mặt phẳng $(SAB)$ và $(SCD)$ có điểm chung $S$ và lần lượt chứa hai đường thẳng song song $AB \\parallel CD$, nên giao tuyến là đường thẳng đi qua $S$ và song song với $AB, CD$.'
        ],
        extension: [
          'Định lí giao tuyến ba mặt phẳng là công cụ chuẩn để tìm giao tuyến khi hai mặt phẳng chứa hai cặp đường thẳng song song.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Hình Học -  Bài 2. Hai Đường Thẳng Song Song (bản mới) - Toán 11 | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=SYHbQDXbuLc', videoId: 'SYHbQDXbuLc' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 11 |  TỔNG HỢP HÌNH HỌC QUAN HỆ SONG SONG TRONG KHÔNG GIAN ÔN THI CUỐI KÌ 1', url: 'https://www.youtube.com/watch?v=ysW20YZ1TFs', videoId: 'ysW20YZ1TFs' }
      ]
    },
    {
      id: '11-1-b12',
      chapterId: '11-1-c4',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 12. Đường thẳng và mặt phẳng song song',
      summary: 'Dấu hiệu nhận biết và tính chất của đường thẳng song song với mặt phẳng.',
      theory: {
        definition: [
          'Đường thẳng $d$ gọi là song song với mặt phẳng $(\\alpha)$, kí hiệu $d \\parallel (\\alpha)$, nếu $d$ và $(\\alpha)$ không có điểm chung.'
        ],
        properties: [
          'Dấu hiệu nhận biết: nếu đường thẳng $d$ không nằm trong $(\\alpha)$ và $d$ song song với một đường thẳng $d\'$ nằm trong $(\\alpha)$ thì $d \\parallel (\\alpha)$.',
          'Định lí giao tuyến: cho $d \\parallel (\\alpha)$; nếu mặt phẳng $(\\beta)$ chứa $d$ và cắt $(\\alpha)$ theo giao tuyến $d\'$ thì $d \\parallel d\'$.',
          'Nếu hai mặt phẳng phân biệt cùng song song với một đường thẳng thì giao tuyến của chúng (nếu có) cũng song song với đường thẳng đó.'
        ],
        notes: [
          'Khi chứng minh $d \\parallel (\\alpha)$, phải nêu đủ ba ý: $d \\not\\subset (\\alpha)$, $d\' \\subset (\\alpha)$ và $d \\parallel d\'$.'
        ],
        examples: [
          'Ví dụ: Cho tứ diện $ABCD$, gọi $M, N$ lần lượt là trung điểm của $AB$ và $AC$. Khi đó $MN$ là đường trung bình $\\triangle ABC$ nên $MN \\parallel BC$; do $MN \\not\\subset (BCD)$ và $BC \\subset (BCD)$ nên $MN \\parallel (BCD)$.'
        ],
        extension: [
          'Từ tính song song giữa đường thẳng và mặt phẳng có thể suy ra các tỉ số đoạn thẳng song song theo định lí Thalès.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Đường Thẳng Song Song với Mặt Phẳng (Toán 11) | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=_5YbZ7Y7OwY', videoId: '_5YbZ7Y7OwY' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 11 |  TỔNG HỢP HÌNH HỌC QUAN HỆ SONG SONG TRONG KHÔNG GIAN ÔN THI CUỐI KÌ 1', url: 'https://www.youtube.com/watch?v=ysW20YZ1TFs', videoId: 'ysW20YZ1TFs' }
      ]
    },
    {
      id: '11-1-b13',
      chapterId: '11-1-c4',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 13. Hai mặt phẳng song song',
      summary: 'Dấu hiệu nhận biết hai mặt phẳng song song, tính chất giao tuyến và định lí Thalès trong không gian.',
      theory: {
        definition: [
          'Hai mặt phẳng $(\\alpha)$ và $(\\beta)$ gọi là song song, kí hiệu $(\\alpha) \\parallel (\\beta)$, nếu chúng không có điểm chung.'
        ],
        properties: [
          'Dấu hiệu nhận biết: nếu mặt phẳng $(\\alpha)$ chứa hai đường thẳng cắt nhau $a, b$ và cả $a, b$ cùng song song với mặt phẳng $(\\beta)$ thì $(\\alpha) \\parallel (\\beta)$.',
          'Qua một điểm nằm ngoài $(\\alpha)$, có một và chỉ một mặt phẳng song song với $(\\alpha)$.',
          'Nếu $(\\alpha) \\parallel (\\beta)$ và mặt phẳng $(\\gamma)$ cắt $(\\alpha), (\\beta)$ theo hai giao tuyến $a, b$ thì $a \\parallel b$.',
          'Định lí Thalès trong không gian: ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kì những đoạn thẳng tương ứng tỉ lệ.'
        ],
        notes: [
          'Hình lăng trụ có hai đáy là hai đa giác bằng nhau nằm trên hai mặt phẳng song song và các cạnh bên song song, bằng nhau; hình hộp là hình lăng trụ có đáy là hình bình hành.'
        ],
        examples: [
          'Ví dụ: Cho hình chóp $S.ABC$, gọi $M, N, P$ lần lượt là trung điểm $SA, SB, SC$. Ta có $MN \\parallel AB \\Rightarrow MN \\parallel (ABC)$ và $MP \\parallel AC \\Rightarrow MP \\parallel (ABC)$; vì $MN, MP \\subset (MNP)$ cắt nhau tại $M$ nên $(MNP) \\parallel (ABC)$.'
        ],
        extension: [
          'Hai mặt phẳng song song thường dùng để dựng thiết diện hoặc chứng minh các đoạn thẳng bằng nhau/tỉ lệ.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Hai Mặt Phẳng Song Song (Toán 11) |Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=RbMx7eeMfoE', videoId: 'RbMx7eeMfoE' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 11 |  TỔNG HỢP HÌNH HỌC QUAN HỆ SONG SONG TRONG KHÔNG GIAN ÔN THI CUỐI KÌ 1', url: 'https://www.youtube.com/watch?v=ysW20YZ1TFs', videoId: 'ysW20YZ1TFs' }
      ]
    },
    {
      id: '11-1-b14',
      chapterId: '11-1-c4',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 14. Phép chiếu song song',
      summary: 'Khái niệm phép chiếu song song, các tính chất bảo toàn và quy tắc vẽ hình biểu diễn.',
      theory: {
        definition: [
          'Cho mặt phẳng $(P)$ (mặt phẳng chiếu) và đường thẳng $\\Delta$ cắt $(P)$ (phương chiếu). Với mỗi điểm $M$, đường thẳng qua $M$ song song (hoặc trùng) với $\\Delta$ cắt $(P)$ tại $M\'$ được gọi là hình chiếu song song của $M$ trên $(P)$ theo phương $\\Delta$.'
        ],
        properties: [
          'Phép chiếu song song biến ba điểm thẳng hàng thành ba điểm thẳng hàng và không làm thay đổi thứ tự của chúng.',
          'Biến đường thẳng thành đường thẳng (nếu không song song với $\\Delta$), tia thành tia, đoạn thẳng thành đoạn thẳng.',
          'Biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau.',
          'Giữ nguyên tỉ số độ dài của hai đoạn thẳng cùng nằm trên một đường thẳng hoặc nằm trên hai đường thẳng song song.'
        ],
        notes: [
          'Khi vẽ hình biểu diễn: hình bình hành, hình chữ nhật, hình vuông, hình thoi đều biểu diễn bằng hình bình hành; hình tròn biểu diễn bằng hình elip; trung điểm đoạn thẳng vẫn là trung điểm.'
        ],
        examples: [
          'Ví dụ: Trên hình biểu diễn của hình vuông $ABCD$ tâm $O$ qua phép chiếu song song (mặt phẳng chứa hình vuông không song song với phương chiếu), ảnh $A\'B\'C\'D\'$ là hình bình hành và $O\'$ là giao điểm hai đường chéo $A\'C\', B\'D\'$ (cũng là trung điểm mỗi đường chéo).'
        ],
        extension: [
          'Phép chiếu song song không bảo toàn độ dài đoạn thẳng và độ lớn góc nói chung.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Hai Mặt Phẳng Song Song (Toán 11) |Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=RbMx7eeMfoE', videoId: 'RbMx7eeMfoE' },
        { teacher: 'Trung Anh Siêu Nhân', title: 'Toán 11 |  TỔNG HỢP HÌNH HỌC QUAN HỆ SONG SONG TRONG KHÔNG GIAN ÔN THI CUỐI KÌ 1', url: 'https://www.youtube.com/watch?v=ysW20YZ1TFs', videoId: 'ysW20YZ1TFs' }
      ]
    },
    {
      id: '11-1-b15',
      chapterId: '11-1-c5',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 15. Giới hạn của dãy số',
      summary: 'Giới hạn hữu hạn của dãy số, giới hạn cơ bản, quy tắc tính và tổng cấp số nhân lùi vô hạn.',
      theory: {
        definition: [
          '$\\lim_{n \\to +\\infty} u_n = 0$ nếu $|u_n|$ có thể nhỏ hơn một số dương bé tùy ý kể từ một số hạng nào đó trở đi. $\\lim_{n \\to +\\infty} u_n = L$ nếu $\\lim_{n \\to +\\infty} (u_n - L) = 0$.'
        ],
        properties: [
          'Giới hạn cơ bản: $\\lim_{n \\to +\\infty} \\frac{1}{n^k} = 0$ ($k \\in \\mathbb{N}^*$); $\\lim_{n \\to +\\infty} q^n = 0$ nếu $|q| < 1$; $\\lim_{n \\to +\\infty} c = c$.',
          'Phép toán (khi $\\lim u_n = L, \\lim v_n = M$): $\\lim(u_n \\pm v_n) = L \\pm M$; $\\lim(u_n v_n) = LM$; $\\lim\\frac{u_n}{v_n} = \\frac{L}{M}$ ($M \\neq 0$); $\\lim\\sqrt{u_n} = \\sqrt{L}$ (khi $u_n \\ge 0, L \\ge 0$).',
          'Tổng cấp số nhân lùi vô hạn ($|q| < 1$): $S = u_1 + u_1q + u_1q^2 + \\dots = \\frac{u_1}{1 - q}$.'
        ],
        notes: [
          'Với phân thức theo $n$, chia cả tử và mẫu cho lũy thừa bậc cao nhất của $n$ ở mẫu. Với hiệu hai căn thức bậc hai, nhân lượng liên hợp.'
        ],
        examples: [
          'Ví dụ 1: $\\lim_{n \\to +\\infty} \\frac{4n^2 - n + 1}{2n^2 + 3} = \\lim_{n \\to +\\infty} \\frac{4 - \\frac{1}{n} + \\frac{1}{n^2}}{2 + \\frac{3}{n^2}} = \\frac{4}{2} = 2$.',
          'Ví dụ 2: Tổng $S = 1 + \\frac{1}{3} + \\frac{1}{9} + \\dots + \\frac{1}{3^{n-1}} + \\dots$ là cấp số nhân lùi vô hạn có $u_1 = 1, q = \\frac{1}{3}$ nên $S = \\frac{1}{1 - \\frac{1}{3}} = \\frac{3}{2}$.'
        ],
        extension: [
          'Dãy số có giới hạn hữu hạn thì bị chặn, nhưng dãy số bị chặn chưa chắc có giới hạn.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Giới Hạn của Dãy Số (Full Dạng) - SGK Mới - Toán 11 || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=8DDhE7CNmgU', videoId: '8DDhE7CNmgU' }
      ]
    },
    {
      id: '11-1-b16',
      chapterId: '11-1-c5',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 16. Giới hạn của hàm số',
      summary: 'Giới hạn hàm số tại một điểm, giới hạn một bên, giới hạn tại vô cực và khử dạng vô định $\\frac{0}{0}$.',
      theory: {
        definition: [
          'Cho hàm số $y = f(x)$ xác định trên khoảng $K$ chứa $x_0$ (có thể trừ $x_0$). Ta nói $\\lim_{x \\to x_0} f(x) = L$ nếu với mọi dãy $(x_n)$ trong $K \\setminus \\{x_0\\}$ thỏa mãn $\\lim x_n = x_0$, ta có $\\lim f(x_n) = L$.',
          'Tương tự có giới hạn một bên $\\lim_{x \\to x_0^+} f(x), \\lim_{x \\to x_0^-} f(x)$ và giới hạn tại vô cực $\\lim_{x \\to \\pm\\infty} f(x)$.'
        ],
        properties: [
          'Điều kiện tồn tại giới hạn hữu hạn: $\\lim_{x \\to x_0} f(x) = L \\Leftrightarrow \\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = L$.',
          'Với $k \\in \\mathbb{N}^*$: $\\lim_{x \\to +\\infty} x^k = +\\infty$; $\\lim_{x \\to -\\infty} x^k = +\\infty$ nếu $k$ chẵn và $-\\infty$ nếu $k$ lẻ; $\\lim_{x \\to \\pm\\infty} \\frac{c}{x^k} = 0$.'
        ],
        notes: [
          'Khi gặp dạng vô định $\\frac{0}{0}$, phân tích tử và mẫu thành nhân tử để khử $(x - x_0)$ hoặc nhân biểu thức liên hợp.',
          'Khi $x \\to -\\infty$, lưu ý $\\sqrt{x^2} = |x| = -x$.'
        ],
        examples: [
          'Ví dụ 1: $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4$.',
          'Ví dụ 2: $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 3}}{2x - 1} = \\lim_{x \\to -\\infty} \\frac{-\\sqrt{1 + \\frac{3}{x^2}}}{2 - \\frac{1}{x}} = -\\frac{1}{2}$.'
        ],
        extension: [
          'Giới hạn hàm số là cơ sở để định nghĩa tính liên tục của hàm số và đạo hàm.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Giới Hạn của Hàm Số (Full Dạng) - Toán 11 (SGK Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=Pfxx7ERGunM', videoId: 'Pfxx7ERGunM' }
      ]
    },
    {
      id: '11-1-b17',
      chapterId: '11-1-c5',
      volumeId: 'toan-11-tap-1',
      title: 'Bài 17. Hàm số liên tục',
      summary: 'Hàm số liên tục tại một điểm, trên khoảng/đoạn và định lí giá trị trung gian.',
      theory: {
        definition: [
          'Hàm số $y = f(x)$ xác định trên khoảng $K$ chứa $x_0$ được gọi là liên tục tại $x_0$ nếu $\\lim_{x \\to x_0} f(x) = f(x_0)$. Nếu không, hàm số gián đoạn tại $x_0$.',
          'Hàm số liên tục trên một khoảng nếu liên tục tại mọi điểm của khoảng đó; liên tục trên đoạn $[a;b]$ nếu liên tục trên $(a;b)$ và $\\lim_{x \\to a^+} f(x) = f(a)$, $\\lim_{x \\to b^-} f(x) = f(b)$.'
        ],
        properties: [
          'Hàm đa thức liên tục trên $\\mathbb{R}$; hàm phân thức hữu tỉ và các hàm lượng giác liên tục trên từng khoảng của tập xác định.',
          'Tổng, hiệu, tích, thương (mẫu khác $0$) của các hàm số liên tục tại $x_0$ cũng liên tục tại $x_0$.',
          'Định lí giá trị trung gian: nếu $y = f(x)$ liên tục trên $[a;b]$ và $f(a)\\cdot f(b) < 0$ thì tồn tại ít nhất một số $c \\in (a;b)$ sao cho $f(c) = 0$.'
        ],
        notes: [
          'Để chứng minh phương trình $f(x) = 0$ có nghiệm trong $(a;b)$, chỉ ra $f$ liên tục trên $[a;b]$ và $f(a)\\cdot f(b) < 0$.'
        ],
        examples: [
          'Ví dụ 1: Với $f(x) = \\frac{x^2 - 1}{x - 1}$ khi $x \\neq 1$ và $f(1) = m + 3$: $\\lim_{x \\to 1} f(x) = 2$, hàm số liên tục tại $x = 1 \\Leftrightarrow m + 3 = 2 \\Leftrightarrow m = -1$.',
          'Ví dụ 2: Phương trình $x^3 + x - 1 = 0$ có $f(x) = x^3 + x - 1$ liên tục trên $[0;1]$, $f(0) = -1 < 0$ và $f(1) = 1 > 0$, nên có ít nhất một nghiệm trong $(0;1)$.'
        ],
        extension: [
          'Định lí giá trị trung gian thường dùng để định vị nghiệm của phương trình đại số hoặc phương trình siêu việt.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Hàm Số Liên Tục (Full Dạng) - Toán 11 (SGK Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=G52YuT72lfg', videoId: 'G52YuT72lfg' }
      ]
    },

    // ---------- TOÁN 11 – TẬP 2 ----------
    {
      id: '11-2-b18',
      chapterId: '11-2-c6',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 18. Lũy thừa với số mũ thực',
      summary: 'Lũy thừa với số mũ nguyên, hữu tỉ, thực, căn bậc $n$ và tính chất so sánh lũy thừa.',
      theory: {
        definition: [
          'Số mũ nguyên dương: $a^n = a\\cdot a\\cdots a$ ($n$ thừa số); với $a \\neq 0$: $a^0 = 1$, $a^{-n} = \\frac{1}{a^n}$.',
          'Căn bậc $n$ ($n \\ge 2$): $b$ là căn bậc $n$ của $a$ nếu $b^n = a$. Khi $n$ lẻ, mọi $a$ có đúng một căn bậc $n$; khi $n$ chẵn: $a > 0$ có hai căn đối nhau, $a = 0$ có căn là $0$, $a < 0$ không có căn bậc $n$.',
          'Với $a > 0$: số mũ hữu tỉ $a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$ ($m \\in \\mathbb{Z}, n \\in \\mathbb{N}, n \\ge 2$); số mũ thực $a^\\alpha$ là giới hạn của $a^{r_n}$ khi dãy hữu tỉ $r_n \\to \\alpha$.'
        ],
        properties: [
          'Với $a, b > 0$ và $\\alpha, \\beta \\in \\mathbb{R}$: $a^\\alpha a^\\beta = a^{\\alpha + \\beta}$; $\\frac{a^\\alpha}{a^\\beta} = a^{\\alpha - \\beta}$; $(a^\\alpha)^\\beta = a^{\\alpha\\beta}$; $(ab)^\\alpha = a^\\alpha b^\\alpha$; $\\left(\\frac{a}{b}\\right)^\\alpha = \\frac{a^\\alpha}{b^\\alpha}$.',
          'So sánh lũy thừa: nếu $a > 1$ thì $a^\\alpha > a^\\beta \\Leftrightarrow \\alpha > \\beta$; nếu $0 < a < 1$ thì $a^\\alpha > a^\\beta \\Leftrightarrow \\alpha < \\beta$.'
        ],
        notes: [
          'Số mũ $0$ hoặc âm cần cơ số khác $0$; số mũ không nguyên cần cơ số dương.',
          'Khi $n$ chẵn, $\\sqrt[n]{a^n} = |a|$.'
        ],
        examples: [
          'Ví dụ 1: $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 2^2 = 4$.',
          'Ví dụ 2: Với $a > 0$: $a^{\\frac{1}{2}} \\cdot a^{\\frac{1}{3}} = a^{\\frac{5}{6}}$ (hoặc $a^{\\frac{1}{2}} : a^{\\frac{1}{3}} = a^{\\frac{1}{6}}$).'
        ],
        extension: [
          'Tính đơn điệu của hàm lũy thừa $y = x^\\alpha$ trên $(0; +\\infty)$ phụ thuộc dấu của $\\alpha$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Lũy Thừa Với Số Mũ Thực -Công Thức Lũy Thừa  (Toán 11 - Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=zSnMIO2D4oE', videoId: 'zSnMIO2D4oE' }
      ]
    },
    {
      id: '11-2-b19',
      chapterId: '11-2-c6',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 19. Lôgarit',
      summary: 'Định nghĩa lôgarit, lôgarit thập phân, lôgarit tự nhiên và các quy tắc tính, đổi cơ số.',
      theory: {
        definition: [
          'Cho $0 < a \\neq 1$ và $M > 0$: $\\alpha = \\log_a M \\Leftrightarrow a^\\alpha = M$.',
          'Lôgarit thập phân là lôgarit cơ số $10$ (kí hiệu $\\log M$); lôgarit tự nhiên là lôgarit cơ số $e \\approx 2,718$ (kí hiệu $\\ln M$).'
        ],
        properties: [
          '$\\log_a 1 = 0$; $\\log_a a = 1$; $a^{\\log_a M} = M$; $\\log_a(a^\\alpha) = \\alpha$.',
          'Với $M, N > 0$: $\\log_a(MN) = \\log_a M + \\log_a N$; $\\log_a\\frac{M}{N} = \\log_a M - \\log_a N$; $\\log_a(M^\\alpha) = \\alpha\\log_a M$.',
          'Công thức đổi cơ số ($0 < b \\neq 1$): $\\log_a M = \\frac{\\log_b M}{\\log_b a}$.'
        ],
        notes: [
          'Không tồn tại lôgarit của số âm hoặc số $0$.',
          '$\\log_a(M + N)$ không bằng $\\log_a M + \\log_a N$.'
        ],
        examples: [
          'Ví dụ 1: $\\log_2 40 - \\log_2 5 = \\log_2 \\frac{40}{5} = \\log_2 8 = 3$.',
          'Ví dụ 2: Lãi kép $6\\%$/năm, tiền gấp đôi khi $1,06^n \\ge 2 \\Leftrightarrow n \\ge \\frac{\\log 2}{\\log 1,06} \\approx 11,9$, vậy cần ít nhất $12$ năm.'
        ],
        extension: [
          'Đẳng thức đổi cơ số đặc biệt: $\\log_{a^k} b = \\frac{1}{k}\\log_a b$ ($k \\neq 0$).'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Logarit - Công Thức Logarit (Toán 11 - SGK Mới)  - Full Dạng || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=EwK9C9SjsmY', videoId: 'EwK9C9SjsmY' }
      ]
    },
    {
      id: '11-2-b20',
      chapterId: '11-2-c6',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 20. Hàm số mũ và hàm số lôgarit',
      summary: 'Tập xác định, tập giá trị, tính đơn điệu, đồ thị và đường tiệm cận của hàm số mũ và hàm số lôgarit.',
      theory: {
        definition: [
          'Hàm số mũ có dạng $y = a^x$ ($0 < a \\neq 1$); hàm số lôgarit có dạng $y = \\log_a x$ ($0 < a \\neq 1$).'
        ],
        properties: [
          'Hàm số mũ $y = a^x$: TXĐ $\\mathbb{R}$, TGT $(0; +\\infty)$, đồng biến khi $a > 1$ và nghịch biến khi $0 < a < 1$; đồ thị đi qua $(0;1)$ và $(1;a)$, nhận trục $Ox$ làm tiệm cận ngang.',
          'Hàm số lôgarit $y = \\log_a x$: TXĐ $(0; +\\infty)$, TGT $\\mathbb{R}$, đồng biến khi $a > 1$ và nghịch biến khi $0 < a < 1$; đồ thị đi qua $(1;0)$ và $(a;1)$, nhận trục $Oy$ làm tiệm cận đứng.'
        ],
        notes: [
          'Cả hai hàm đều liên tục trên tập xác định; đồ thị $y = a^x$ và $y = \\log_a x$ (cùng cơ số $a$) đối xứng nhau qua đường thẳng $y = x$.'
        ],
        examples: [
          'Ví dụ 1: Hàm số $y = \\log_3(x - 2)$ xác định khi $x - 2 > 0 \\Leftrightarrow x > 2$.',
          'Ví dụ 2: Vì $0 < 0,5 < 1$ nên hàm số $y = 0,5^x$ nghịch biến trên $\\mathbb{R}$, do đó $0,5^3 < 0,5^2$.'
        ],
        extension: [
          'Tính đơn điệu của hàm số mũ và lôgarit được dùng trực tiếp để giải bất phương trình và so sánh biểu thức.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Hàm Số Mũ - Hàm Số Logarit và Đồ Thị (Toán 11 - Sgk Mới)  || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=6k3ERq4EPMo', videoId: '6k3ERq4EPMo' }
      ]
    },
    {
      id: '11-2-b21',
      chapterId: '11-2-c6',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 21. Phương trình, bất phương trình mũ và lôgarit',
      summary: 'Giải phương trình và bất phương trình mũ, lôgarit cơ bản.',
      theory: {
        definition: [
          'Các phương trình và bất phương trình mũ, lôgarit cơ bản có dạng $a^x = b$, $\\log_a x = b$, $a^x > b$, $\\log_a x > b$ (với $0 < a \\neq 1$).'
        ],
        properties: [
          'Phương trình mũ: $a^x = b$ có nghiệm duy nhất $x = \\log_a b$ nếu $b > 0$, vô nghiệm nếu $b \\le 0$; $a^u = a^v \\Leftrightarrow u = v$.',
          'Phương trình lôgarit: $\\log_a x = b \\Leftrightarrow x = a^b$; $\\log_a u = \\log_a v \\Leftrightarrow u = v$ (với điều kiện $u > 0, v > 0$).',
          'Bất phương trình mũ: $a^x > b$ có tập nghiệm $\\mathbb{R}$ nếu $b \\le 0$; khi $b > 0$: $x > \\log_a b$ nếu $a > 1$ và $x < \\log_a b$ nếu $0 < a < 1$.',
          'Bất phương trình lôgarit: $\\log_a x > b$ tương đương $x > a^b$ nếu $a > 1$ và $0 < x < a^b$ nếu $0 < a < 1$.'
        ],
        notes: [
          'Luôn đặt điều kiện dương cho biểu thức dưới lôgarit.',
          'Khi cơ số nhỏ hơn $1$ ($0 < a < 1$), giải bất phương trình phải đổi chiều bất đẳng thức.'
        ],
        examples: [
          'Ví dụ 1: $2^{x+1} = 8 = 2^3 \\Leftrightarrow x + 1 = 3 \\Leftrightarrow x = 2$.',
          'Ví dụ 2: $\\log_{0,5}(x - 1) > 2$ (cơ số $0,5 < 1$): $0 < x - 1 < 0,5^2 = 0,25 \\Leftrightarrow 1 < x < 1,25$.'
        ],
        extension: [
          'Đặt ẩn phụ ($t = a^x > 0$ hoặc $t = \\log_a x$) là phương pháp phổ biến khi gặp phương trình/bất phương trình bậc hai theo mũ hoặc lôgarit.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 4. Phương Trình Mũ và Phương Trình Logarit - Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=oP-lCtOxkx4', videoId: 'oP-lCtOxkx4' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bất Phương Trình Mũ (Toán 11-Sgk Mới) | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=SVMPRxB1tk0', videoId: 'SVMPRxB1tk0' }
      ]
    },
    {
      id: '11-2-b22',
      chapterId: '11-2-c7',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 22. Hai đường thẳng vuông góc',
      summary: 'Góc giữa hai đường thẳng trong không gian và điều kiện hai đường thẳng vuông góc.',
      theory: {
        definition: [
          'Góc giữa hai đường thẳng $m, n$ trong không gian là góc giữa hai đường thẳng $a, b$ cùng đi qua một điểm và lần lượt song song (hoặc trùng) với $m, n$; số đo góc thuộc $[0^\\circ; 90^\\circ]$.',
          'Hai đường thẳng $a$ và $b$ gọi là vuông góc với nhau, kí hiệu $a \\perp b$, nếu góc giữa chúng bằng $90^\\circ$.'
        ],
        properties: [
          'Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng còn lại.',
          'Nếu $\\vec{u}, \\vec{v}$ lần lượt là vectơ chỉ phương của hai đường thẳng $a, b$ thì $a \\perp b \\Leftrightarrow \\vec{u}\\cdot\\vec{v} = 0$.'
        ],
        notes: [
          'Hai đường thẳng vuông góc trong không gian có thể cắt nhau hoặc chéo nhau.',
          'Trong không gian, hai đường thẳng cùng vuông góc với đường thẳng thứ ba chưa chắc song song với nhau.'
        ],
        examples: [
          'Ví dụ: Trong hình lập phương $ABCD.A\'B\'C\'D\'$, $AB \\perp B\'C\'$ vì $B\'C\' \\parallel BC$ và $AB \\perp BC$; góc giữa $AC$ và $B\'D\'$ bằng $90^\\circ$ vì $B\'D\' \\parallel BD$ và $AC \\perp BD$.'
        ],
        extension: [
          'Dời đường thẳng song song về chung gốc hoặc chung điểm cắt giúp xác định góc giữa hai đường chéo nhau dễ dàng hơn.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Hình học - Bài 1. Hai Đường Thẳng Vuông Góc (Toán 11 - SGK Mới) - Full Dạng || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=I85jWCRlwuE', videoId: 'I85jWCRlwuE' }
      ]
    },
    {
      id: '11-2-b23',
      chapterId: '11-2-c7',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 23. Đường thẳng vuông góc với mặt phẳng',
      summary: 'Định nghĩa, dấu hiệu nhận biết đường thẳng vuông góc với mặt phẳng và các tính chất liên quan.',
      theory: {
        definition: [
          'Đường thẳng $d$ gọi là vuông góc với mặt phẳng $(P)$, kí hiệu $d \\perp (P)$, nếu $d$ vuông góc với mọi đường thẳng nằm trong $(P)$.'
        ],
        properties: [
          'Dấu hiệu nhận biết: nếu đường thẳng $d$ vuông góc với hai đường thẳng cắt nhau cùng nằm trong $(P)$ thì $d \\perp (P)$.',
          'Qua một điểm cho trước có duy nhất một mặt phẳng vuông góc với đường thẳng cho trước và duy nhất một đường thẳng vuông góc với mặt phẳng cho trước.',
          'Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song với nhau; hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song với nhau.',
          'Nếu $a \\parallel b$ và $(P) \\perp a$ thì $(P) \\perp b$; nếu $(P) \\parallel (Q)$ và $d \\perp (P)$ thì $d \\perp (Q)$.'
        ],
        notes: [
          'Hai đường thẳng trong dấu hiệu nhận biết bắt buộc phải cắt nhau.'
        ],
        examples: [
          'Ví dụ: Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông và $SA \\perp (ABCD)$. Vì $BC \\perp AB$ và $BC \\perp SA$ nên $BC \\perp (SAB)$, suy ra $BC \\perp SB$.'
        ],
        extension: [
          'Chứng minh một đường thẳng vuông góc với một đường thẳng khác trong không gian thường đi qua việc chứng minh đường thẳng đó vuông góc với một mặt phẳng chứa đường kia.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Đường Thẳng Vuông Góc Với Mặt Phẳng - Toán 11( Sgk Mới ) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=wCJ-Fp5Rjhk', videoId: 'wCJ-Fp5Rjhk' }
      ]
    },
    {
      id: '11-2-b24',
      chapterId: '11-2-c7',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng',
      summary: 'Phép chiếu vuông góc, góc giữa đường thẳng và mặt phẳng và định lí ba đường vuông góc.',
      theory: {
        definition: [
          'Phép chiếu vuông góc lên mặt phẳng $(P)$ là phép chiếu song song theo phương vuông góc với $(P)$.',
          'Góc giữa đường thẳng $a$ và mặt phẳng $(P)$ bằng $90^\\circ$ nếu $a \\perp (P)$; nếu $a$ không vuông góc với $(P)$ thì là góc giữa $a$ và hình chiếu vuông góc $a\'$ của $a$ trên $(P)$.'
        ],
        properties: [
          'Định lí ba đường vuông góc: cho đường thẳng $b$ nằm trong $(P)$, đường thẳng $a$ không nằm trong $(P)$ và không vuông góc với $(P)$, gọi $a\'$ là hình chiếu vuông góc của $a$ trên $(P)$. Khi đó $b \\perp a \\Leftrightarrow b \\perp a\'$.'
        ],
        notes: [
          'Góc giữa đường thẳng và mặt phẳng luôn thuộc $[0^\\circ; 90^\\circ]$. Muốn tìm hình chiếu của $SB$ lên đáy, hãy xác định hình chiếu của $S$ lên đáy.'
        ],
        examples: [
          'Ví dụ: Cho $SA \\perp (ABC)$ với $SA = AB = a$. Hình chiếu của $SB$ trên $(ABC)$ là $AB$ nên góc giữa $SB$ và $(ABC)$ là $\\widehat{SBA}$, có $\\tan\\widehat{SBA} = \\frac{SA}{AB} = 1$, vậy góc bằng $45^\\circ$.'
        ],
        extension: [
          'Trong tam giác vuông tạo bởi đường xiên, hình chiếu và đường cao, tỉ số lượng giác giúp tính nhanh góc và độ dài.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Phép Chiếu Vuông Góc. Góc Giữa Đường Thẳng Và Mặt Phẳng - Toán 11 (Sgk Mới) || Thầy Tiến', url: 'https://www.youtube.com/watch?v=G9yuFd0d4E8', videoId: 'G9yuFd0d4E8' }
      ]
    },
    {
      id: '11-2-b25',
      chapterId: '11-2-c7',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 25. Hai mặt phẳng vuông góc',
      summary: 'Góc giữa hai mặt phẳng, góc nhị diện, hình lăng trụ đứng – đều, hình chóp đều và điều kiện vuông góc.',
      theory: {
        definition: [
          'Góc giữa hai mặt phẳng $(P)$ và $(Q)$ là góc giữa hai đường thẳng lần lượt vuông góc với $(P)$ và $(Q)$; $(P) \\perp (Q)$ khi góc đó bằng $90^\\circ$.',
          'Góc nhị diện $[M, d, N]$ tạo bởi hai nửa mặt phẳng chung bờ $d$; góc phẳng nhị diện $\\widehat{mOn}$ có $O \\in d$, $Om, On$ thuộc hai nửa mặt phẳng và cùng vuông góc với $d$, số đo thuộc $[0^\\circ; 180^\\circ]$.',
          'Lăng trụ đứng có cạnh bên vuông góc với đáy; lăng trụ đều là lăng trụ đứng có đáy là đa giác đều; hình chóp đều có đáy là đa giác đều và các cạnh bên bằng nhau (chân đường cao trùng tâm đáy).'
        ],
        properties: [
          'Nếu mặt phẳng này chứa một đường thẳng vuông góc với mặt phẳng kia thì hai mặt phẳng đó vuông góc với nhau.',
          'Nếu $(P) \\perp (Q)$ và đường thẳng $a$ nằm trong $(P)$, vuông góc với giao tuyến của $(P)$ và $(Q)$ thì $a \\perp (Q)$.',
          'Nếu hai mặt phẳng cắt nhau cùng vuông góc với mặt phẳng $(R)$ thì giao tuyến của chúng cũng vuông góc với $(R)$.'
        ],
        notes: [
          'Góc giữa hai mặt phẳng không vượt quá $90^\\circ$, còn góc phẳng nhị diện có thể là góc tù.'
        ],
        examples: [
          'Ví dụ: Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Vì $BC \\perp (SAB)$ nên $(SBC) \\perp (SAB)$; góc nhị diện $[S, BC, A]$ có góc phẳng nhị diện là $\\widehat{SBA} = 45^\\circ$.'
        ],
        extension: [
          'Xác định giao tuyến vuông góc với một mặt phẳng thường là bước then chốt để dựng góc phẳng nhị diện hoặc tính khoảng cách.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Chứng Minh Hai Mặt Phẳng Vuông Góc  - Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=wVqZEjsUyG0', videoId: 'wVqZEjsUyG0' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Góc Nhị Diện - Góc Phẳng Nhị Diện (Full Dạng) - Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=SY4vx1PDMMA', videoId: 'SY4vx1PDMMA' }
      ]
    },
    {
      id: '11-2-b26',
      chapterId: '11-2-c7',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 26. Khoảng cách',
      summary: 'Khoảng cách từ điểm đến đường thẳng/mặt phẳng, giữa đường và mặt song song, giữa hai mặt song song và đoạn vuông góc chung.',
      theory: {
        definition: [
          'Khoảng cách từ điểm $M$ đến đường thẳng $a$ hoặc mặt phẳng $(P)$ là độ dài đoạn $MH$, với $H$ là hình chiếu vuông góc của $M$ trên $a$ hoặc $(P)$.',
          'Khoảng cách giữa đường thẳng song song với mặt phẳng, hoặc giữa hai mặt phẳng song song, bằng khoảng cách từ một điểm bất kì của đối tượng này đến đối tượng kia.',
          'Đường vuông góc chung của hai đường thẳng chéo nhau $a, b$ là đường thẳng cắt cả $a$ và $b$ đồng thời vuông góc với cả hai; độ dài đoạn vuông góc chung là $d(a,b)$.'
        ],
        properties: [
          '$d(a, b)$ bằng khoảng cách từ đường thẳng $a$ đến mặt phẳng chứa $b$ và song song với $a$.'
        ],
        notes: [
          'Khoảng cách luôn là độ dài ngắn nhất; đường cao của hình chóp chính là khoảng cách từ đỉnh đến mặt đáy.'
        ],
        examples: [
          'Ví dụ: Cho $SA \\perp (ABC)$, tam giác $ABC$ vuông tại $B$ và $SA = AB = a$. Kẻ $AH \\perp SB$ thì $AH \\perp (SBC)$, do đó $d(A, (SBC)) = AH = \\frac{a\\sqrt{2}}{2}$.'
        ],
        extension: [
          'Quy đổi khoảng cách từ điểm đến mặt phẳng thông qua tỉ số đoạn thẳng song song hoặc dùng thể tích khối chóp.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Khoảng Cách Từ 1 Điểm Đến Mặt Phẳng (Full Dạng) - Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=rbApqDRPHBg', videoId: 'rbApqDRPHBg' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Khoảng Cách Giữa Hai Đường Thẳng Chéo Nhau  (Full Dạng) - Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=APdtdVZnwHE', videoId: 'APdtdVZnwHE' }
      ]
    },
    {
      id: '11-2-b27',
      chapterId: '11-2-c7',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 27. Thể tích',
      summary: 'Công thức thể tích khối chóp, khối lăng trụ, hình chóp cụt đều, hình hộp chữ nhật và hình lập phương.',
      theory: {
        definition: [
          'Thể tích của khối đa diện đo phần không gian mà nó chiếm giữ (tính theo đơn vị thể tích như $\\text{cm}^3, \\text{m}^3$).'
        ],
        properties: [
          'Thể tích khối chóp: $V_{\\text{chóp}} = \\frac{1}{3}Sh$ ($S$ là diện tích đáy, $h$ là chiều cao).',
          'Thể tích khối lăng trụ: $V_{\\text{lăng trụ}} = Sh$; riêng hình hộp chữ nhật có $V = abc$ và hình lập phương cạnh $a$ có $V = a^3$.',
          'Thể tích hình chóp cụt đều: $V_{\\text{chóp cụt}} = \\frac{1}{3}h\\left(S + \\sqrt{SS\'} + S\'\\right)$ ($S, S\'$ là diện tích hai đáy, $h$ là chiều cao).'
        ],
        notes: [
          'Chiều cao $h$ là khoảng cách vuông góc từ đỉnh/mặt trên đến mặt đáy, không phải độ dài cạnh bên (trừ khi cạnh bên vuông góc với đáy).'
        ],
        examples: [
          'Ví dụ 1: Khối chóp có đáy là hình vuông cạnh $a$ và chiều cao $3a$ có thể tích $V = \\frac{1}{3} \\cdot a^2 \\cdot 3a = a^3$.',
          'Ví dụ 2: Khối lăng trụ đứng có đáy là tam giác đều cạnh $a$ và cạnh bên $2a$ có thể tích $V = \\frac{a^2\\sqrt{3}}{4} \\cdot 2a = \\frac{a^3\\sqrt{3}}{2}$.'
        ],
        extension: [
          'Tỉ số thể tích của hai khối chóp chung đỉnh và có đáy cùng nằm trên một mặt phẳng bằng tỉ số diện tích hai đáy.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Thể Tích Khối Chóp Toán 11 - Sgk Mới - (Full Dạng) - Phần 1 | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=cMv_HEnT9x0', videoId: 'cMv_HEnT9x0' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Thể Tích Khối Chóp, Chóp Cụt và Lăng Trụ (Toán 11- Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=Rcesp8cnA94', videoId: 'Rcesp8cnA94' }
      ]
    },
    {
      id: '11-2-b28',
      chapterId: '11-2-c8',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập',
      summary: 'Biến cố hợp, biến cố giao, biến cố độc lập và phân biệt với biến cố xung khắc.',
      theory: {
        definition: [
          'Biến cố hợp của $A$ và $B$, kí hiệu $A \\cup B$, là biến cố "$A$ hoặc $B$ xảy ra" (ít nhất một trong hai biến cố xảy ra).',
          'Biến cố giao của $A$ và $B$, kí hiệu $AB$ (hoặc $A \\cap B$), là biến cố "cả $A$ và $B$ cùng xảy ra".',
          'Hai biến cố $A$ và $B$ gọi là độc lập nếu việc xảy ra hay không xảy ra của biến cố này không làm thay đổi xác suất xảy ra của biến cố kia.'
        ],
        properties: [
          'Nếu $A$ và $B$ độc lập thì các cặp biến cố $A$ và $\\overline{B}$, $\\overline{A}$ và $B$, $\\overline{A}$ và $\\overline{B}$ cũng độc lập.'
        ],
        notes: [
          'Hai biến cố xung khắc ($A \\cap B = \\emptyset$) khác với hai biến cố độc lập; hai biến cố xung khắc có xác suất dương thì không độc lập.'
        ],
        examples: [
          'Ví dụ: Gieo một con xúc xắc, $\\Omega = \\{1;2;3;4;5;6\\}$. Gọi $A$: "số chấm chẵn" $= \\{2;4;6\\}$ và $B$: "số chấm lớn hơn $3$" $= \\{4;5;6\\}$. Khi đó $A \\cup B = \\{2;4;5;6\\}$ và $AB = \\{4;6\\}$.'
        ],
        extension: [
          'Xác định đúng phép hợp hay phép giao giúp chuyển bài toán ngôn ngữ sang tập hợp và xác suất chuẩn xác.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Biến Cố Hợp. Biến Cố Giao. Biến Cố Độc Lập - Toán 11 (Sgk Mới) || Thầy Tiến', url: 'https://www.youtube.com/watch?v=ZZU3BwXUDG8', videoId: 'ZZU3BwXUDG8' }
      ]
    },
    {
      id: '11-2-b29',
      chapterId: '11-2-c8',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 29. Công thức cộng xác suất',
      summary: 'Công thức cộng cho hai biến cố xung khắc, hai biến cố bất kì và biến cố đối.',
      theory: {
        definition: [
          'Công thức cộng xác suất tính xác suất của biến cố hợp $A \\cup B$ từ xác suất của $A$, $B$ và biến cố giao $AB$.'
        ],
        properties: [
          'Nếu $A$ và $B$ xung khắc: $P(A \\cup B) = P(A) + P(B)$.',
          'Với $A$ và $B$ bất kì: $P(A \\cup B) = P(A) + P(B) - P(AB)$.',
          'Biến cố đối: $P(\\overline{A}) = 1 - P(A)$.'
        ],
        notes: [
          'Không được bỏ qua $-P(AB)$ khi hai biến cố có thể đồng thời xảy ra. Với bài toán "ít nhất một", thường tính gián tiếp qua biến cố đối.'
        ],
        examples: [
          'Ví dụ 1: Rút ngẫu nhiên $1$ lá từ bộ bài $52$ lá, xác suất rút được lá cơ hoặc lá $K$ là $\\frac{13}{52} + \\frac{4}{52} - \\frac{1}{52} = \\frac{16}{52} = \\frac{4}{13}$.',
          'Ví dụ 2: Lớp có $60\\%$ học sinh thích Toán, $50\\%$ thích Văn, $30\\%$ thích cả hai. Xác suất chọn được học sinh thích ít nhất một môn là $0,6 + 0,5 - 0,3 = 0,8$.'
        ],
        extension: [
          'Công thức cộng xác suất mở rộng được cho ba hay nhiều biến cố đôi một xung khắc.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Biến Cố Xung Khắc - Công Thức Cộng Xác Suất - Toán 11 (Sgk Mới) || Thầy Tiến', url: 'https://www.youtube.com/watch?v=FCkn4hPIMF4', videoId: 'FCkn4hPIMF4' }
      ]
    },
    {
      id: '11-2-b30',
      chapterId: '11-2-c8',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 30. Công thức nhân xác suất cho hai biến cố độc lập',
      summary: 'Công thức nhân xác suất khi hai biến cố độc lập và vận dụng giải bài toán nhiều giai đoạn.',
      theory: {
        definition: [
          'Công thức nhân xác suất liên hệ xác suất của biến cố giao $AB$ với xác suất thành phần khi $A$ và $B$ độc lập.'
        ],
        properties: [
          'Nếu $A$ và $B$ độc lập thì $P(AB) = P(A) \\cdot P(B)$.',
          'Nếu $P(AB) \\neq P(A) \\cdot P(B)$ thì $A$ và $B$ không độc lập.'
        ],
        notes: [
          'Chỉ áp dụng $P(AB) = P(A)\\cdot P(B)$ khi đã khẳng định được hai biến cố độc lập. Có thể dùng sơ đồ hình cây để kết hợp quy tắc nhân và cộng.'
        ],
        examples: [
          'Ví dụ: Hai xạ thủ bắn độc lập, xác suất trúng lần lượt là $0,8$ và $0,7$. Cả hai cùng trúng: $0,8 \\cdot 0,7 = 0,56$; ít nhất một người trúng: $1 - 0,2 \\cdot 0,3 = 0,94$; đúng một người trúng: $0,8 \\cdot 0,3 + 0,2 \\cdot 0,7 = 0,38$.'
        ],
        extension: [
          'Phân chia biến cố thành các trường hợp xung khắc trước khi nhân xác suất giúp tránh đếm lặp.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Công Thức Nhân Xác Suất Cho Hai Biến Cố Độc Lập - Toán 11 (Sgk Mới) || Thầy Tiến', url: 'https://www.youtube.com/watch?v=La3DbRFClvA', videoId: 'La3DbRFClvA' }
      ]
    },
    {
      id: '11-2-b31',
      chapterId: '11-2-c9',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 31. Định nghĩa và ý nghĩa của đạo hàm',
      summary: 'Định nghĩa đạo hàm tại một điểm, phương trình tiếp tuyến và ý nghĩa cơ học của đạo hàm.',
      theory: {
        definition: [
          'Cho hàm số $y = f(x)$ xác định trên khoảng $(a;b)$ và $x_0 \\in (a;b)$. Nếu giới hạn hữu hạn $\\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}$ tồn tại thì giới hạn đó gọi là đạo hàm của $f$ tại $x_0$, kí hiệu $f\'(x_0)$.'
        ],
        properties: [
          'Ý nghĩa hình học: $f\'(x_0)$ là hệ số góc của tiếp tuyến với đồ thị hàm số tại điểm $M(x_0; f(x_0))$; phương trình tiếp tuyến là $y = f\'(x_0)(x - x_0) + f(x_0)$.',
          'Ý nghĩa vật lí: với chuyển động $s = s(t)$, vận tốc tức thời là $v(t) = s\'(t)$; với điện lượng $Q = Q(t)$, cường độ dòng điện tức thời là $I(t) = Q\'(t)$.'
        ],
        notes: [
          'Nếu hàm số có đạo hàm tại $x_0$ thì liên tục tại $x_0$, nhưng chiều ngược lại không đúng (ví dụ $y = |x|$ liên tục tại $0$ nhưng không có đạo hàm tại $0$).'
        ],
        examples: [
          'Ví dụ: Cho $f(x) = x^2$ tại $x_0 = 2$: $f\'(2) = \\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4$; phương trình tiếp tuyến là $y = 4(x - 2) + 4 = 4x - 4$.'
        ],
        extension: [
          'Số $e$ gắn với giới hạn $\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = e \\approx 2,718$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Tính Đạo Hàm Theo Định Nghĩa - Toán 11 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=JpTuvBKKn0E', videoId: 'JpTuvBKKn0E' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Phương Trình Tiếp Tuyến - Ý nghĩa Hình Học của Đạo Hàm (Toán 11 - Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=D14U_PwMROE', videoId: 'D14U_PwMROE' }
      ]
    },
    {
      id: '11-2-b32',
      chapterId: '11-2-c9',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 32. Các quy tắc tính đạo hàm',
      summary: 'Quy tắc tính đạo hàm tổng, hiệu, tích, thương, hàm hợp và bảng đạo hàm cơ bản.',
      theory: {
        definition: [
          'Đạo hàm của hàm hợp $y = f(u)$ với $u = g(x)$ được tính theo công thức $y\'_x = y\'_u \\cdot u\'_x$.'
        ],
        properties: [
          'Quy tắc tính: $(u \\pm v)\' = u\' \\pm v\'$; $(ku)\' = ku\'$; $(uv)\' = u\'v + uv\'$; $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$ ($v \\neq 0$).',
          'Bảng đạo hàm: $(x^n)\' = nx^{n-1}$ ($n \\in \\mathbb{N}^*$), $(u^n)\' = nu^{n-1}u\'$; $\\left(\\frac{1}{x}\\right)\' = -\\frac{1}{x^2}$, $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$; $(\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}$, $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$; $(\\sin x)\' = \\cos x$, $(\\sin u)\' = u\'\\cos u$; $(\\cos x)\' = -\\sin x$, $(\\cos u)\' = -u\'\\sin u$; $(\\tan x)\' = \\frac{1}{\\cos^2 x}$, $(\\tan u)\' = \\frac{u\'}{\\cos^2 u}$; $(\\cot x)\' = -\\frac{1}{\\sin^2 x}$, $(\\cot u)\' = -\\frac{u\'}{\\sin^2 u}$; $(e^x)\' = e^x$, $(e^u)\' = u\'e^u$; $(a^x)\' = a^x\\ln a$, $(a^u)\' = u\'a^u\\ln a$; $(\\ln x)\' = \\frac{1}{x}$, $(\\ln u)\' = \\frac{u\'}{u}$; $(\\log_a x)\' = \\frac{1}{x\\ln a}$, $(\\log_a u)\' = \\frac{u\'}{u\\ln a}$.'
        ],
        notes: [
          '$(uv)\'$ khác $u\'\\cdot v\'$. Khi đạo hàm hàm hợp đừng quên nhân thêm $u\'$. Góc $x$ trong hàm lượng giác tính bằng rađian.'
        ],
        examples: [
          'Ví dụ 1: $(x^3 - 2x + 5)\' = 3x^2 - 2$.',
          'Ví dụ 2: $[\\sin(x^2 + 1)]\' = (x^2 + 1)\'\\cdot\\cos(x^2 + 1) = 2x\\cos(x^2 + 1)$.'
        ],
        extension: [
          'Các giới hạn lượng giác và mũ – lôgarit cơ bản khi $x \\to 0$: $\\frac{\\sin x}{x} \\to 1$, $\\frac{e^x - 1}{x} \\to 1$, $\\frac{\\ln(1+x)}{x} \\to 1$.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Tính Đạo Hàm Theo Quy Tắc - Công Thức Đạo Hàm (Toán 11 - Sgk Mới)  || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=urTcYmq3s8Q', videoId: 'urTcYmq3s8Q' }
      ]
    },
    {
      id: '11-2-b33',
      chapterId: '11-2-c9',
      volumeId: 'toan-11-tap-2',
      title: 'Bài 33. Đạo hàm cấp hai',
      summary: 'Định nghĩa đạo hàm cấp hai và ý nghĩa gia tốc tức thời trong chuyển động.',
      theory: {
        definition: [
          'Nếu hàm số $y = f(x)$ có đạo hàm $f\'(x)$ và $f\'(x)$ lại có đạo hàm thì đạo hàm của $f\'(x)$ gọi là đạo hàm cấp hai của $f(x)$, kí hiệu $y\'\'$ hoặc $f\'\'(x)$.'
        ],
        properties: [
          '$f\'\'(x) = [f\'(x)]\'$.',
          'Ý nghĩa cơ học: với chuyển động thẳng có phương trình $s = s(t)$, gia tốc tức thời tại thời điểm $t$ là $a(t) = v\'(t) = s\'\'(t)$.'
        ],
        notes: [
          '$f\'\'(x)$ khác $[f\'(x)]^2$. Nên rút gọn biểu thức $y\'$ trước khi tính đạo hàm cấp hai.'
        ],
        examples: [
          'Ví dụ 1: Với $y = x^4$: $y\' = 4x^3$, suy ra $y\'\' = 12x^2$.',
          'Ví dụ 2: Với $s(t) = t^3 - 3t^2$ (m, giây): $v(t) = 3t^2 - 6t$, $a(t) = 6t - 6$; tại $t = 2\\text{ s}$ có gia tốc $a(2) = 6\\text{ m/s}^2$.'
        ],
        extension: [
          'Đạo hàm cấp hai còn gắn với tính lồi/lõm và điểm uốn của đồ thị hàm số.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Đạo Hàm Cấp Hai -  Ý Nghĩa Vật Lý của Đạo Hàm (Toán 11 - Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=qBmYX1wchkY', videoId: 'qBmYX1wchkY' }
      ]
    },

    // ---------- TOÁN 12 – TẬP 1 ----------
    {
      id: '12-1-b1',
      chapterId: '12-1-c1',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 1. Tính đơn điệu và cực trị của hàm số',
      summary: 'Điều kiện đơn điệu bằng đạo hàm, cực đại – cực tiểu, dấu hiệu đổi dấu của f\' và lưu ý trình bày.',
      theory: {
        definition: [
          'Cho hàm số y = f(x) xác định trên tập K (khoảng, đoạn hoặc nửa khoảng): đồng biến trên K nếu \\forall x_1, x_2 \\in K, x_1 < x_2 \\Rightarrow f(x_1) < f(x_2) (đồ thị đi lên từ trái sang phải); nghịch biến trên K nếu \\forall x_1, x_2 \\in K, x_1 < x_2 \\Rightarrow f(x_1) > f(x_2) (đồ thị đi xuống từ trái sang phải).',
          'Cho f liên tục trên (a; b) và x_0 \\in (a; b): x_0 là điểm cực đại nếu \\exists h > 0 sao cho f(x) < f(x_0) với mọi x \\in (x_0 - h; x_0 + h), x \\neq x_0; x_0 là điểm cực tiểu nếu \\exists h > 0 sao cho f(x) > f(x_0) với mọi x \\in (x_0 - h; x_0 + h), x \\neq x_0.'
        ],
        properties: [
          'Nếu f\'(x) > 0 với mọi x \\in K thì f đồng biến trên K; nếu f\'(x) < 0 với mọi x \\in K thì f nghịch biến trên K (vẫn đúng khi f\'(x) \\ge 0 hoặc f\'(x) \\le 0 và f\'(x) = 0 chỉ tại hữu hạn điểm).',
          'Các bước xét đơn điệu/cực trị: tìm tập xác định \\rightarrow tính f\'(x) \\rightarrow tìm điểm làm f\'(x) = 0 hoặc f\' không xác định \\rightarrow lập bảng biến thiên \\rightarrow kết luận.',
          'Dấu hiệu cực trị: khi đi qua x_0 theo chiều tăng của x, nếu f\' đổi dấu từ dương sang âm thì x_0 là điểm cực đại; từ âm sang dương thì x_0 là điểm cực tiểu.'
        ],
        notes: [
          'Phân biệt điểm cực trị của hàm số (x_0), giá trị cực trị (f(x_0)) và điểm cực trị của đồ thị M(x_0; f(x_0)).',
          'f\'(x_0) = 0 chưa đủ để có cực trị (ví dụ y = x^3 có y\'(0) = 0 nhưng không có cực trị).',
          'Hàm số vẫn có thể đạt cực trị tại điểm không có đạo hàm (ví dụ y = |x| tại x = 0). Không gộp các khoảng đơn điệu bằng dấu \\cup.'
        ],
        examples: [
          'Ví dụ 1: y = x^3 - 3x^2 + 2 có y\' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0 hoặc x = 2; đồng biến trên (-\\infty; 0) và (2; +\\infty), nghịch biến trên (0; 2); cực đại tại x = 0 (y = 2), cực tiểu tại x = 2 (y = -2).',
          'Ví dụ 2: y = \\frac{x + 1}{x - 1} có y\' = -\\frac{2}{(x - 1)^2} < 0 với x \\neq 1; nghịch biến trên (-\\infty; 1) và (1; +\\infty), không có cực trị.'
        ],
        extension: [
          'Dùng bảng biến thiên kết hợp số lần đổi dấu của f\' để biện luận số nghiệm của phương trình f(x) = m.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Tính Đơn Điệu và Cực Trị Của Hàm Số - Full (Toán 12 - Sgk Mới)|| Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=C64H0h3qiRc', videoId: 'C64H0h3qiRc' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1.1 Tính Đơn Điệu Của Hàm Số - Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=zsxktJWNxVI', videoId: 'zsxktJWNxVI' }
      ]
    },
    {
      id: '12-1-b2',
      chapterId: '12-1-c1',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số',
      summary: 'Định nghĩa GTLN – GTNN, quy tắc tìm trên đoạn [a; b] và trên khoảng.',
      theory: {
        definition: [
          'Cho hàm số y = f(x) xác định trên D: M là giá trị lớn nhất (max) nếu f(x) \\le M với mọi x \\in D và tồn tại x_0 \\in D sao cho f(x_0) = M; m là giá trị nhỏ nhất (min) nếu f(x) \\ge m với mọi x \\in D và tồn tại x_0 \\in D sao cho f(x_0) = m.'
        ],
        properties: [
          'Trên đoạn [a; b] (f liên tục, f\' = 0 hoặc không xác định tại hữu hạn điểm): tìm các điểm x_i \\in (a; b) mà f\'(x_i) = 0 hoặc không xác định; tính f(a), f(b) và các f(x_i); số lớn nhất là max, số nhỏ nhất là min.',
          'Trên một khoảng: lập bảng biến thiên rồi kết luận.'
        ],
        notes: [
          'Hàm liên tục trên một đoạn luôn có max và min; trên một khoảng có thể không có.',
          'Hàm đồng biến trên [a; b] có min = f(a), max = f(b); hàm nghịch biến có ngược lại.',
          'Khi đặt ẩn phụ, cần tìm đúng miền giá trị (điều kiện) của ẩn mới.'
        ],
        examples: [
          'Ví dụ 1: y = x^3 - 3x + 1 trên [0; 2]: y\' = 0 \\Leftrightarrow x = 1; y(0) = 1, y(1) = -1, y(2) = 3 nên max = 3, min = -1.',
          'Ví dụ 2: y = x + \\frac{4}{x} trên (0; +\\infty): y\' = 1 - \\frac{4}{x^2} = 0 \\Leftrightarrow x = 2; bảng biến thiên cho min = y(2) = 4, không có max.'
        ],
        extension: [
          'Áp dụng tìm GTLN – GTNN trên khoảng/đoạn để giải các bài toán tối ưu hình học và thực tiễn.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Giá Trị Lớn Nhất - Nhỏ Nhất của Hàm Số - Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=WsMJEaCQsoA', videoId: 'WsMJEaCQsoA' }
      ]
    },
    {
      id: '12-1-b3',
      chapterId: '12-1-c1',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 3. Đường tiệm cận của đồ thị hàm số',
      summary: 'Định nghĩa và cách tìm tiệm cận ngang, tiệm cận đứng và tiệm cận xiên.',
      theory: {
        definition: [
          'Tiệm cận ngang: đường thẳng y = y_0 là tiệm cận ngang nếu \\lim_{x \\to +\\infty} f(x) = y_0 hoặc \\lim_{x \\to -\\infty} f(x) = y_0.',
          'Tiệm cận đứng: đường thẳng x = x_0 là tiệm cận đứng nếu ít nhất một giới hạn một bên của f(x) khi x \\to x_0^+ hoặc x \\to x_0^- bằng +\\infty hoặc -\\infty.',
          'Tiệm cận xiên: đường thẳng y = ax + b (a \\neq 0) là tiệm cận xiên nếu f(x) - (ax + b) \\to 0 khi x \\to +\\infty hoặc x \\to -\\infty, với a = \\lim_{x \\to \\pm\\infty} \\frac{f(x)}{x} và b = \\lim_{x \\to \\pm\\infty} [f(x) - ax].'
        ],
        properties: [
          'Với y = \\frac{ax + b}{cx + d} (c \\neq 0, ad - bc \\neq 0): tiệm cận đứng là x = -\\frac{d}{c}, tiệm cận ngang là y = \\frac{a}{c}.',
          'Với phân thức bậc hai trên bậc nhất không chia hết: thực hiện phép chia đa thức để tách phần tiệm cận xiên.'
        ],
        notes: [
          'Mẫu bằng 0 chưa chắc là tiệm cận đứng (ví dụ \\frac{x^2 - 1}{x - 1} không có tiệm cận đứng).',
          'Về cùng một phía vô cực, đồ thị không thể vừa có tiệm cận ngang vừa có tiệm cận xiên.'
        ],
        examples: [
          'Ví dụ 1: y = \\frac{2x + 1}{x - 1} có tiệm cận đứng x = 1 và tiệm cận ngang y = 2.',
          'Ví dụ 2: y = \\frac{x^2 + x + 1}{x - 1} = x + 2 + \\frac{3}{x - 1} có tiệm cận đứng x = 1 và tiệm cận xiên y = x + 2.'
        ],
        extension: [
          'Giao điểm của tiệm cận đứng và tiệm cận ngang/xiên là tâm đối xứng của đồ thị hàm phân thức tương ứng.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Đường Tiệm Cận của Đồ Thị hàm Số - Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=o6g5ZpOczLc', videoId: 'o6g5ZpOczLc' }
      ]
    },
    {
      id: '12-1-b4',
      chapterId: '12-1-c1',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 4. Khảo sát sự biến thiên và vẽ đồ thị hàm số',
      summary: 'Sơ đồ khảo sát hàm số, đặc điểm đồ thị bậc ba và phân thức, tương giao đồ thị.',
      theory: {
        definition: [
          'Sơ đồ khảo sát: (1) Tìm tập xác định; (2) Khảo sát sự biến thiên (đạo hàm, chiều biến thiên, cực trị, giới hạn, tiệm cận, bảng biến thiên); (3) Vẽ đồ thị (xác định cực trị, giao với các trục, tính đối xứng).'
        ],
        properties: [
          'Hàm bậc ba y = ax^3 + bx^2 + cx + d (a \\neq 0): có 2 hoặc 0 điểm cực trị; tâm đối xứng là điểm uốn có hoành độ x = -\\frac{b}{3a}.',
          'Hàm nhất biến y = \\frac{ax + b}{cx + d}: không có cực trị; tâm đối xứng là giao điểm hai tiệm cận.',
          'Hàm bậc hai trên bậc nhất y = \\frac{ax^2 + bx + c}{px + q}: có 2 hoặc 0 điểm cực trị; tâm đối xứng là giao điểm của tiệm cận đứng và tiệm cận xiên.'
        ],
        notes: [
          'Với hàm bậc ba, nếu a > 0 thì nhánh phải đi lên, nếu a < 0 thì nhánh phải đi xuống.',
          'Số nghiệm của phương trình f(x) = m bằng số giao điểm của đồ thị y = f(x) và đường thẳng y = m.'
        ],
        examples: [
          'Ví dụ 1: y = x^3 - 3x^2 + 2 có cực đại (0; 2), cực tiểu (2; -2), tâm đối xứng (1; 0); phương trình x^3 - 3x^2 + 2 = m có 3 nghiệm phân biệt khi -2 < m < 2.',
          'Ví dụ 2: y = \\frac{x + 1}{x - 1} có tiệm cận x = 1, y = 1, tâm đối xứng (1; 1), qua (0; -1) và (-1; 0), nghịch biến trên từng khoảng xác định.'
        ],
        extension: [
          'Nhận dạng nhanh hàm số thông qua dáng đồ thị, tiệm cận, giao điểm trục tung/trục hoành và điểm cực trị.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 4. Khảo Sát và Vẽ Đồ Thị Hàm Số - Toán 12 (Sgk Mới)  || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=990wEB5yo2k', videoId: '990wEB5yo2k' }
      ]
    },
    {
      id: '12-1-b5',
      chapterId: '12-1-c1',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn',
      summary: 'Ý nghĩa tốc độ thay đổi của đạo hàm và quy trình giải bài toán tối ưu.',
      theory: {
        definition: [
          'Đạo hàm biểu thị tốc độ thay đổi tức thời của một đại lượng: với chuyển động s = s(t), vận tốc là v(t) = s\'(t) và gia tốc là a(t) = v\'(t).'
        ],
        properties: [
          'Các bước giải bài toán tối ưu: (1) Chọn ẩn x và đặt điều kiện theo thực tế; (2) Biểu diễn đại lượng cần tối ưu thành hàm f(x); (3) Tìm max hoặc min của f trên miền điều kiện; (4) Trả lời kèm đơn vị.'
        ],
        notes: [
          'Luôn kiểm tra điều kiện thực tế của nghiệm (ví dụ số người, số sản phẩm phải là số nguyên).'
        ],
        examples: [
          'Ví dụ 1: Tấm bìa vuông cạnh 12 cm cắt 4 góc vuông cạnh x (0 < x < 6) gập thành hộp không nắp: V = x(12 - 2x)^2; V\' = (12 - 2x)(12 - 6x) = 0 \\Rightarrow x = 2, thể tích lớn nhất 128 cm^3.',
          'Ví dụ 2: Vật chuyển động s(t) = -t^3 + 9t^2 (m), 0 \\le t \\le 6 (s): v(t) = -3t^2 + 18t đạt lớn nhất tại t = 3 s với v = 27 m/s.'
        ],
        extension: [
          'Trong kinh tế, C\'(x) là chi phí biên và R\'(x) là doanh thu biên khi sản xuất thêm đơn vị sản phẩm.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 5. Ứng Dụng Đạo Hàm Giải Quyết Bài Toán Thực Tế  (Toán 12 - Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=DYFeDU9oFG4', videoId: 'DYFeDU9oFG4' }
      ]
    },

    // ---------- TOÁN 12 – TẬP 1 | CHƯƠNG II ----------
    {
      id: '12-1-b6',
      chapterId: '12-1-c2',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 6. Vectơ trong không gian',
      summary: 'Khái niệm vectơ trong không gian, phép cộng/trừ, tích với một số và tích vô hướng.',
      theory: {
        definition: [
          'Vectơ trong không gian là đoạn thẳng có hướng; độ dài vectơ là khoảng cách giữa điểm đầu và điểm cuối.',
          'Hai vectơ cùng phương khi giá song song hoặc trùng nhau; bằng nhau khi cùng hướng và cùng độ dài; đối nhau khi ngược hướng và cùng độ dài; vectơ-không có độ dài bằng 0.'
        ],
        properties: [
          'Quy tắc ba điểm: \\vec{AB} + \\vec{BC} = \\vec{AC}; quy tắc hiệu: \\vec{AB} - \\vec{AC} = \\vec{CB}; hình bình hành ABCD: \\vec{AB} + \\vec{AD} = \\vec{AC}; hình hộp ABCD.A\'B\'C\'D\': \\vec{AB} + \\vec{AD} + \\vec{AA\'} = \\vec{AC\'}.',
          'Trung điểm I của AB: \\vec{MA} + \\vec{MB} = 2\\vec{MI}; trọng tâm tam giác ABC: \\vec{MA} + \\vec{MB} + \\vec{MC} = 3\\vec{MG}; trọng tâm tứ diện ABCD: \\vec{GA} + \\vec{GB} + \\vec{GC} + \\vec{GD} = \\vec{0}.',
          'Tích vô hướng của hai vectơ khác \\vec{0}: \\vec{a} \\cdot \\vec{b} = |\\vec{a}|\\,|\\vec{b}|\\cos(\\vec{a}, \\vec{b}).'
        ],
        notes: [
          'Góc giữa hai vectơ thuộc [0^\\circ; 180^\\circ], xác định sau khi đưa về chung gốc.',
          '\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a} \\cdot \\vec{b} = 0; \\vec{a}^2 = |\\vec{a}|^2; tích vô hướng là một số, không phải vectơ.'
        ],
        examples: [
          'Ví dụ 1: Hình hộp chữ nhật có AB = 1, AD = 2, AA\' = 2 thì |\\vec{AC\'}| = \\sqrt{1^2 + 2^2 + 2^2} = 3.',
          'Ví dụ 2: Hình lập phương cạnh a: góc giữa \\vec{AB} và \\vec{A\'C\'} là 45^\\circ nên \\vec{AB} \\cdot \\vec{A\'C\'} = a \\cdot a\\sqrt{2} \\cdot \\cos 45^\\circ = a^2.'
        ],
        extension: [
          'Dùng quy tắc vectơ trong không gian để chứng minh thẳng hàng, đồng phẳng hoặc tính độ dài đoạn thẳng.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1.1 Vecto Trong Không Gian -Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=phvpqxLNTUQ', videoId: 'phvpqxLNTUQ' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1.2 Tích Vô Hướng và Góc Giữa hai Vecto Trong Không Gian - Toán 12 (Sgk Mới)', url: 'https://www.youtube.com/watch?v=7XaLq6-i3T8', videoId: '7XaLq6-i3T8' }
      ]
    },
    {
      id: '12-1-b7',
      chapterId: '12-1-c2',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 7. Hệ trục toạ độ trong không gian',
      summary: 'Hệ Oxyz, toạ độ điểm và vectơ, hình chiếu vuông góc lên trục và mặt phẳng toạ độ.',
      theory: {
        definition: [
          'Hệ trục toạ độ Oxyz gồm ba trục Ox, Oy, Oz đôi một vuông góc với các vectơ đơn vị \\vec{i}, \\vec{j}, \\vec{k} và gốc O.',
          '\\vec{u} = (x; y; z) \\Leftrightarrow \\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}; M(x; y; z) \\Leftrightarrow \\vec{OM} = (x; y; z); với A(x_A; y_A; z_A), B(x_B; y_B; z_B) thì \\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A).'
        ],
        properties: [
          'Hình chiếu của M(x; y; z) lên Ox là (x; 0; 0), lên Oy là (0; y; 0), lên Oz là (0; 0; z).',
          'Hình chiếu của M(x; y; z) lên (Oxy) là (x; y; 0), lên (Oyz) là (0; y; z), lên (Oxz) là (x; 0; z).'
        ],
        notes: [
          '\\vec{i}^2 = \\vec{j}^2 = \\vec{k}^2 = 1 và \\vec{i} \\cdot \\vec{j} = \\vec{j} \\cdot \\vec{k} = \\vec{k} \\cdot \\vec{i} = 0.',
          'Lấy đối xứng qua mặt phẳng toạ độ thì đổi dấu thành phần không có trong tên mặt phẳng.'
        ],
        examples: [
          'Ví dụ 1: A(1; 2; -1), B(3; 0; 1) \\Rightarrow \\vec{AB} = (2; -2; 2).',
          'Ví dụ 2: Hình hộp chữ nhật có A(0; 0; 0), B(2; 0; 0), D(0; 3; 0), A\'(0; 0; 4) \\Rightarrow C\'(2; 3; 4).'
        ],
        extension: [
          'Gắn hệ trục Oxyz hợp lí cho hình hộp, hình lập phương hoặc hình chóp có cạnh vuông góc đáy để toạ độ hoá bài toán.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Hệ Trục Tọa Độ Oxyz - Tọa Độ Điểm và Vecto  (Toán 12- Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=uzN97cFH1II', videoId: 'uzN97cFH1II' }
      ]
    },
    {
      id: '12-1-b8',
      chapterId: '12-1-c2',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 8. Biểu thức toạ độ của các phép toán vectơ',
      summary: 'Cộng, trừ, nhân số, tích vô hướng, độ dài, góc và công thức điểm trong Oxyz.',
      theory: {
        definition: [
          'Cho \\vec{a} = (x; y; z) và \\vec{b} = (x\'; y\'; z\'): \\vec{a} \\pm \\vec{b} = (x \\pm x\'; y \\pm y\'; z \\pm z\'); k\\vec{a} = (kx; ky; kz); \\vec{a} \\cdot \\vec{b} = xx\' + yy\' + zz\'; |\\vec{a}| = \\sqrt{x^2 + y^2 + z^2}.'
        ],
        properties: [
          '\\vec{a} cùng phương \\vec{b} (\\vec{b} \\neq \\vec{0}) \\Leftrightarrow tồn tại k sao cho x = kx\', y = ky\', z = kz\'.',
          '\\cos(\\vec{a}, \\vec{b}) = \\frac{xx\' + yy\' + zz\'}{\\sqrt{x^2 + y^2 + z^2}\\sqrt{x\'^2 + y\'^2 + z\'^2}} (với \\vec{a}, \\vec{b} \\neq \\vec{0}).',
          'Công thức điểm: AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}; trung điểm đoạn thẳng là trung bình cộng toạ độ hai đầu mút; trọng tâm tam giác là trung bình cộng toạ độ 3 đỉnh, trọng tâm tứ diện là trung bình cộng toạ độ 4 đỉnh.'
        ],
        notes: [
          'Công thức cosin yêu cầu cả hai vectơ đều khác \\vec{0}.',
          'Ba điểm A, B, C thẳng hàng \\Leftrightarrow \\vec{AB} và \\vec{AC} cùng phương.'
        ],
        examples: [
          'Ví dụ 1: \\vec{a} = (1; 2; -2), \\vec{b} = (2; -1; 2): \\vec{a} \\cdot \\vec{b} = -4, |\\vec{a}| = |\\vec{b}| = 3 \\Rightarrow \\cos(\\vec{a}, \\vec{b}) = -\\frac{4}{9}.',
          'Ví dụ 2: A(1; 0; 0), B(0; 2; 0), C(0; 0; 3): trọng tâm G(\\frac{1}{3}; \\frac{2}{3}; 1); \\vec{AB} = (-1; 2; 0), \\vec{AC} = (-1; 0; 3) \\Rightarrow \\cos A = \\frac{1}{\\sqrt{5}\\sqrt{10}} = \\frac{\\sqrt{2}}{10}.'
        ],
        extension: [
          'Dùng biểu thức toạ độ để tìm điểm thoả mãn điều kiện hình học như vuông góc, thẳng hàng, hình bình hành hoặc min/max khoảng cách.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Biểu Thức Tọa Độ Phép Toán Vecto Trong Không Gian -Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=G-9G2nDnwqA', videoId: 'G-9G2nDnwqA' }
      ]
    },

    // ---------- TOÁN 12 – TẬP 1 | CHƯƠNG III ----------
    {
      id: '12-1-b9',
      chapterId: '12-1-c3',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 9. Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm',
      summary: 'Công thức khoảng biến thiên R, tứ phân vị Q_r và khoảng tứ phân vị \\Delta_Q cho mẫu ghép nhóm.',
      theory: {
        definition: [
          'Khoảng biến thiên: R = a_{k+1} - a_1 (đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu, với các nhóm đầu/cuối có tần số khác 0).',
          'Khoảng tứ phân vị: \\Delta_Q = Q_3 - Q_1.'
        ],
        properties: [
          'Tứ phân vị Q_r (r = 1, 2, 3) thuộc nhóm [a_p; a_{p+1}) (nhóm đầu tiên có tần số tích luỹ \\ge \\frac{rn}{4}) được tính theo công thức: Q_r = a_p + \\frac{\\frac{rn}{4} - (m_1 + \\dots + m_{p-1})}{m_p}(a_{p+1} - a_p), với n là cỡ mẫu và m_p là tần số của nhóm chứa Q_r.'
        ],
        notes: [
          'R và \\Delta_Q của mẫu ghép nhóm chỉ là giá trị xấp xỉ cho mẫu số liệu gốc.',
          '\\Delta_Q đo độ phân tán của nửa giữa mẫu số liệu nên ít bị ảnh hưởng bởi giá trị bất thường hơn R; R hoặc \\Delta_Q càng lớn thì số liệu càng phân tán.'
        ],
        examples: [
          'Ví dụ 1: Mẫu thời gian tự học (phút) của 40 học sinh gồm [0; 10), [10; 20), [20; 30), [30; 40) với tần số 5, 12, 15, 8: R = 40 - 0 = 40.',
          'Ví dụ 2: Với mẫu trên: Q_1 = 10 + \\frac{10 - 5}{12} \\cdot 10 \\approx 14,17; Q_3 = 20 + \\frac{30 - 17}{15} \\cdot 10 \\approx 28,67 \\Rightarrow \\Delta_Q = 14,5.'
        ],
        extension: [
          'So sánh mức độ phân tán giữa hai mẫu số liệu ghép nhóm qua \\Delta_Q hoặc R.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Khoảng Biến Thiên và  Khoảng Tứ Phân Vị -Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=1Z_YVju9-fk', videoId: '1Z_YVju9-fk' }
      ]
    },
    {
      id: '12-1-b10',
      chapterId: '12-1-c3',
      volumeId: 'toan-12-tap-1',
      title: 'Bài 10. Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm',
      summary: 'Công thức số trung bình, phương sai và độ lệch chuẩn cho mẫu số liệu ghép nhóm.',
      theory: {
        definition: [
          'Với x_i là giá trị đại diện, m_i là tần số nhóm i, cỡ mẫu n và số trung bình \\bar{x} = \\frac{m_1 x_1 + \\dots + m_k x_k}{n}: phương sai là s^2 = \\frac{m_1(x_1 - \\bar{x})^2 + \\dots + m_k(x_k - \\bar{x})^2}{n} = \\frac{m_1 x_1^2 + \\dots + m_k x_k^2}{n} - \\bar{x}^2.',
          'Độ lệch chuẩn: s = \\sqrt{s^2}.'
        ],
        properties: [
          'Độ lệch chuẩn có cùng đơn vị với mẫu số liệu, còn phương sai thì không.',
          'Khi hai mẫu có cùng đơn vị và số trung bình gần nhau, mẫu có độ lệch chuẩn s nhỏ hơn thì độ phân tán thấp hơn (ổn định hơn).'
        ],
        notes: [
          'Trong đầu tư và thực tiễn, độ lệch chuẩn thường dùng để đánh giá mức độ biến động/rủi ro.'
        ],
        examples: [
          'Ví dụ 1: Với mẫu 40 học sinh ở Bài 9: \\bar{x} = \\frac{860}{40} = 21,5; s^2 = \\frac{22000}{40} - 21,5^2 = 87,75; s \\approx 9,37 phút.',
          'Ví dụ 2: Hai xạ thủ cùng đạt điểm trung bình 8,5, độ lệch chuẩn lần lượt 0,6 và 1,4: xạ thủ thứ nhất bắn ổn định hơn.'
        ],
        extension: [
          'Trong thống kê suy diễn/đại học, người ta còn dùng phương sai hiệu chỉnh chia cho n - 1.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Khoảng Biến Thiên và  Khoảng Tứ Phân Vị -Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=1Z_YVju9-fk', videoId: '1Z_YVju9-fk' }
      ]
    },

    // ---------- TOÁN 12 – TẬP 2 | CHƯƠNG IV ----------
    {
      id: '12-2-b11',
      chapterId: '12-2-c4',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 11. Nguyên hàm',
      summary: 'Định nghĩa nguyên hàm, tính chất, bảng nguyên hàm cơ bản và lưu ý khi tính.',
      theory: {
        definition: [
          'Cho hàm số f(x) xác định trên K (khoảng, đoạn hoặc nửa khoảng): hàm số F(x) là một nguyên hàm của f(x) trên K nếu F\'(x) = f(x) với mọi x \\in K.',
          'Nếu F(x) là một nguyên hàm của f(x) trên K thì mọi nguyên hàm của f(x) có dạng F(x) + C (C là hằng số), kí hiệu \\int f(x)\\,dx = F(x) + C.'
        ],
        properties: [
          '\\int k f(x)\\,dx = k \\int f(x)\\,dx (k \\neq 0); \\int [f(x) \\pm g(x)]\\,dx = \\int f(x)\\,dx \\pm \\int g(x)\\,dx; \\int f\'(x)\\,dx = f(x) + C.',
          'Bảng nguyên hàm cơ bản: \\int 0\\,dx = C; \\int 1\\,dx = x + C; \\int x^\\alpha\\,dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + C (\\alpha \\neq -1); \\int \\frac{1}{x}\\,dx = \\ln|x| + C; \\int \\cos x\\,dx = \\sin x + C; \\int \\sin x\\,dx = -\\cos x + C; \\int \\frac{1}{\\cos^2 x}\\,dx = \\tan x + C; \\int \\frac{1}{\\sin^2 x}\\,dx = -\\cot x + C; \\int e^x\\,dx = e^x + C; \\int a^x\\,dx = \\frac{a^x}{\\ln a} + C (0 < a \\neq 1).'
        ],
        notes: [
          'Không quên hằng số +C và dấu giá trị tuyệt đối trong \\ln|x|.',
          'Không có quy tắc nguyên hàm chung cho tích hay thương; cần biến đổi, khai triển hoặc tách phân thức trước.',
          'Mọi hàm số liên tục trên K đều có nguyên hàm trên K.'
        ],
        examples: [
          'Ví dụ 1: \\int \\left(3x^2 + 2\\cos x - \\frac{1}{x}\\right)dx = x^3 + 2\\sin x - \\ln|x| + C.',
          'Ví dụ 2: Tìm F(x) biết F\'(x) = e^x + 2x và F(0) = 3: F(x) = e^x + x^2 + C; vì F(0) = 1 + C = 3 \\Rightarrow C = 2, nên F(x) = e^x + x^2 + 2.'
        ],
        extension: [
          'Công thức mở rộng theo biến tuyến tính: \\int f(ax + b)\\,dx = \\frac{1}{a}F(ax + b) + C (a \\neq 0).'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1.1 Nguyên Hàm Cơ Bản và Công Thức Nguyên Hàm (Toán 12) - Sgk Mới || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=j615s9znk4U', videoId: 'j615s9znk4U' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1.2 Nguyên Hàm Thường Gặp (Hàm Hợp, Hàm Nhiều Công Thức, Hàm Hữu Tỷ) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=7urfQ8s20oY', videoId: '7urfQ8s20oY' }
      ]
    },
    {
      id: '12-2-b12',
      chapterId: '12-2-c4',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 12. Tích phân',
      summary: 'Định nghĩa tích phân, ý nghĩa diện tích, tính chất và cách xử lí giá trị tuyệt đối.',
      theory: {
        definition: [
          'Cho f(x) liên tục trên [a; b] và F(x) là một nguyên hàm của f(x) trên [a; b]: tích phân từ a đến b của f(x) là \\int_a^b f(x)\\,dx = F(x)\\Big|_a^b = F(b) - F(a).',
          'Ý nghĩa hình học: nếu f(x) liên tục và không âm trên [a; b] thì \\int_a^b f(x)\\,dx là diện tích hình thang cong giới hạn bởi đồ thị y = f(x), trục Ox và hai đường thẳng x = a, x = b.'
        ],
        properties: [
          '\\int_a^a f(x)\\,dx = 0; \\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx; \\int_a^b k f(x)\\,dx = k \\int_a^b f(x)\\,dx.',
          '\\int_a^b [f(x) \\pm g(x)]\\,dx = \\int_a^b f(x)\\,dx \\pm \\int_a^b g(x)\\,dx; \\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx (c \\in [a; b]).'
        ],
        notes: [
          'Tích phân không phụ thuộc tên biến: \\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt.',
          'Với hàm có giá trị tuyệt đối, cần phá dấu/tách cận theo dấu của biểu thức bên trong.',
          'Hàm phải liên tục trên cả đoạn lấy tích phân; quãng đường đi được là s = \\int_a^b |v(t)|\\,dt còn độ dịch chuyển là \\int_a^b v(t)\\,dt.'
        ],
        examples: [
          'Ví dụ 1: \\int_1^2 \\left(3x^2 - \\frac{2}{x}\\right)dx = (x^3 - 2\\ln|x|)\\Big|_1^2 = 7 - 2\\ln 2.',
          'Ví dụ 2: \\int_0^3 |x - 1|\\,dx = \\int_0^1 (1 - x)\\,dx + \\int_1^3 (x - 1)\\,dx = \\frac{1}{2} + 2 = \\frac{5}{2}.'
        ],
        extension: [
          'Đọc thêm: đổi biến \\int_a^b f(u(x))u\'(x)\\,dx = \\int_{u(a)}^{u(b)} f(u)\\,du và tích phân từng phần \\int_a^b u\\,dv = uv\\Big|_a^b - \\int_a^b v\\,du.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Tích Phân Và Toán Thực Tế Tích Phân - Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=cNDQkKzfsfw', videoId: 'cNDQkKzfsfw' }
      ]
    },
    {
      id: '12-2-b13',
      chapterId: '12-2-c4',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 13. Ứng dụng hình học của tích phân',
      summary: 'Công thức tính diện tích hình phẳng, thể tích vật thể và thể tích khối tròn xoay.',
      theory: {
        definition: [
          'Diện tích hình phẳng giới hạn bởi y = f(x), trục Ox, x = a, x = b: S = \\int_a^b |f(x)|\\,dx; giới hạn bởi y = f(x), y = g(x), x = a, x = b: S = \\int_a^b |f(x) - g(x)|\\,dx.',
          'Thể tích vật thể nằm giữa hai mặt phẳng vuông góc Ox tại x = a, x = b có diện tích thiết diện S(x) liên tục: V = \\int_a^b S(x)\\,dx.',
          'Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = f(x), trục Ox, x = a, x = b quanh Ox: V = \\pi \\int_a^b [f(x)]^2\\,dx.'
        ],
        properties: [
          'Nếu f(x) - g(x) không đổi dấu trên [a; b] thì S = \\left|\\int_a^b [f(x) - g(x)]\\,dx\\right|.'
        ],
        notes: [
          'Nếu đề bài chưa cho cận, giải phương trình hoành độ giao điểm để xác định cận.',
          'Thể tích khối tròn xoay quanh Ox có hệ số \\pi và bình phương [f(x)]^2.'
        ],
        examples: [
          'Ví dụ 1: Diện tích giữa y = x^2 và y = x + 2: x^2 = x + 2 \\Leftrightarrow x = -1 hoặc x = 2; trên [-1; 2] có x + 2 \\ge x^2 nên S = \\int_{-1}^2 (x + 2 - x^2)\\,dx = \\frac{9}{2}.',
          'Ví dụ 2: Quay hình giới hạn bởi y = \\sqrt{x}, Ox, x = 0, x = 4 quanh Ox: V = \\pi \\int_0^4 x\\,dx = 8\\pi.'
        ],
        extension: [
          'Tách diện tích theo từng khoảng dấu của f(x) - g(x) khi đồ thị cắt nhau bên trong khoảng tích phân.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Ứng Dụng Hình Học của Tích Phân  - Toán 12 (Sgk Mới)  || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=4DE9Cz-e2mo', videoId: '4DE9Cz-e2mo' }
      ]
    },

    // ---------- TOÁN 12 – TẬP 2 | CHƯƠNG V ----------
    {
      id: '12-2-b14',
      chapterId: '12-2-c5',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 14. Phương trình mặt phẳng',
      summary: 'Vectơ pháp tuyến, tích có hướng, các dạng phương trình mặt phẳng, vị trí tương đối và khoảng cách.',
      theory: {
        definition: [
          'Vectơ pháp tuyến của mặt phẳng (P) là vectơ \\vec{n} \\neq \\vec{0} có giá vuông góc với (P). Nếu (P) có cặp vectơ chỉ phương không cùng phương \\vec{u}, \\vec{v} thì có thể chọn \\vec{n} = [\\vec{u}, \\vec{v}].',
          'Tích có hướng của \\vec{u} = (a; b; c) và \\vec{v} = (a\'; b\'; c\'): [\\vec{u}, \\vec{v}] = (bc\' - b\'c; ca\' - c\'a; ab\' - a\'b).'
        ],
        properties: [
          'Phương trình tổng quát: Ax + By + Cz + D = 0 (A, B, C không đồng thời bằng 0), có vectơ pháp tuyến \\vec{n} = (A; B; C).',
          'Mặt phẳng qua M(x_0; y_0; z_0) có pháp tuyến (A; B; C): A(x - x_0) + B(y - y_0) + C(z - z_0) = 0; phương trình đoạn chắn qua A(a; 0; 0), B(0; b; 0), C(0; 0; c) (abc \\neq 0): \\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1.',
          'Với (P_1), (P_2) có pháp tuyến \\vec{n}_1, \\vec{n}_2 và hệ số tự do D_1, D_2: (P_1) \\perp (P_2) \\Leftrightarrow \\vec{n}_1 \\cdot \\vec{n}_2 = 0; (P_1) \\parallel (P_2) \\Leftrightarrow \\vec{n}_1 = k\\vec{n}_2 và D_1 \\neq kD_2; trùng nhau khi thêm D_1 = kD_2.',
          'Khoảng cách từ M(x_0; y_0; z_0) đến (P): d(M, (P)) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}.'
        ],
        notes: [
          'Một mặt phẳng có vô số vectơ pháp tuyến cùng phương.',
          'Phương trình các mặt phẳng toạ độ: (Oxy): z = 0; (Oyz): x = 0; (Oxz): y = 0.'
        ],
        examples: [
          'Ví dụ: Mặt phẳng qua A(1; 0; 0), B(0; 2; 0), C(0; 0; 3) có phương trình \\frac{x}{1} + \\frac{y}{2} + \\frac{z}{3} = 1 \\Leftrightarrow 6x + 3y + 2z - 6 = 0; khoảng cách từ M(1; 1; 1) đến mặt phẳng này là d = \\frac{|6 + 3 + 2 - 6|}{\\sqrt{36 + 9 + 4}} = \\frac{5}{7}.'
        ],
        extension: [
          'Ba vectơ \\vec{a}, \\vec{b}, \\vec{c} đồng phẳng \\Leftrightarrow [\\vec{a}, \\vec{b}] \\cdot \\vec{c} = 0.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Phương Trình Mặt Phẳng - Hình Oxyz (Full Dạng) - Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=PciV6qoMQXU', videoId: 'PciV6qoMQXU' }
      ]
    },
    {
      id: '12-2-b15',
      chapterId: '12-2-c5',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 15. Phương trình đường thẳng trong không gian',
      summary: 'Vectơ chỉ phương, phương trình tham số – chính tắc, vị trí tương đối và giao điểm.',
      theory: {
        definition: [
          'Vectơ chỉ phương của đường thẳng d là vectơ \\vec{u} \\neq \\vec{0} có giá song song hoặc trùng với d.'
        ],
        properties: [
          'Đường thẳng qua M(x_0; y_0; z_0) có vectơ chỉ phương \\vec{u} = (a; b; c): phương trình tham số là x = x_0 + at, y = y_0 + bt, z = z_0 + ct (t \\in \\mathbb{R}); phương trình chính tắc (khi abc \\neq 0) là \\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}.',
          'Vị trí tương đối giữa d_1 (qua M_1, VTCP \\vec{u}_1) và d_2 (qua M_2, VTCP \\vec{u}_2): trùng nhau nếu \\vec{u}_1, \\vec{u}_2 cùng phương và M_1 \\in d_2; song song nếu \\vec{u}_1, \\vec{u}_2 cùng phương và M_1 \\notin d_2; cắt nhau nếu [\\vec{u}_1, \\vec{u}_2] \\neq \\vec{0} và [\\vec{u}_1, \\vec{u}_2] \\cdot \\vec{M_1 M_2} = 0; chéo nhau nếu [\\vec{u}_1, \\vec{u}_2] \\cdot \\vec{M_1 M_2} \\neq 0.',
          'd_1 \\perp d_2 \\Leftrightarrow \\vec{u}_1 \\cdot \\vec{u}_2 = 0.'
        ],
        notes: [
          'Tìm giao điểm của đường thẳng và mặt phẳng bằng cách thay phương trình tham số theo t vào phương trình mặt phẳng rồi giải t.',
          'Hai đường thẳng vuông góc trong không gian có thể cắt nhau hoặc chéo nhau.'
        ],
        examples: [
          'Ví dụ 1: Đường thẳng qua A(1; 2; -1), B(3; 1; 1) có \\vec{u} = \\vec{AB} = (2; -1; 2), phương trình tham số: x = 1 + 2t, y = 2 - t, z = -1 + 2t.',
          'Ví dụ 2: Giao điểm của đường thẳng trên với (P): x + y + z - 8 = 0: thay vào được 2 + 3t = 8 \\Rightarrow t = 2, giao điểm là (5; 0; 3).'
        ],
        extension: [
          'Tham số hoá điểm thuộc đường thẳng theo t để giải các bài toán khoảng cách hoặc hình chiếu.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Phương Trình Đường Thẳng - Hình Oxyz (Full Dạng) - Toán 12 || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=pE0nx6XGwD0', videoId: 'pE0nx6XGwD0' }
      ]
    },
    {
      id: '12-2-b16',
      chapterId: '12-2-c5',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 16. Công thức tính góc trong không gian',
      summary: 'Công thức tính góc giữa hai đường thẳng, đường thẳng với mặt phẳng và hai mặt phẳng.',
      theory: {
        definition: [
          'Gọi \\vec{u}_1, \\vec{u}_2 là vectơ chỉ phương của hai đường thẳng d_1, d_2; \\vec{n}_1, \\vec{n}_2 là vectơ pháp tuyến của hai mặt phẳng (P), (Q).'
        ],
        properties: [
          'Góc giữa hai đường thẳng: \\cos(d_1, d_2) = \\frac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1|\\,|\\vec{u}_2|}.',
          'Góc giữa đường thẳng d và mặt phẳng (P): \\sin(d, (P)) = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}.',
          'Góc giữa hai mặt phẳng: \\cos((P), (Q)) = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}.'
        ],
        notes: [
          'Góc giữa đường thẳng và mặt phẳng dùng \\sin; hai trường hợp còn lại dùng \\cos.',
          'Cả ba loại góc đều thuộc [0^\\circ; 90^\\circ] nên tử số luôn lấy giá trị tuyệt đối.'
        ],
        examples: [
          'Ví dụ 1: \\vec{u}_1 = (1; 1; 0), \\vec{u}_2 = (0; 1; 1): \\cos = \\frac{1}{\\sqrt{2}\\sqrt{2}} = \\frac{1}{2} \\Rightarrow góc bằng 60^\\circ.',
          'Ví dụ 2: Đường thẳng có \\vec{u} = (1; 0; 1) và mặt phẳng (Oxy) có \\vec{n} = (0; 0; 1): \\sin = \\frac{1}{\\sqrt{2}} \\Rightarrow góc bằng 45^\\circ.'
        ],
        extension: [
          'Khi góc giữa hai đối tượng bằng 0^\\circ hoặc 90^\\circ, kiểm tra trực tiếp quan hệ song song/trùng hoặc vuông góc của các vectơ chỉ phương/pháp tuyến.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Hình Oxyz (Toán 12): Góc và Khoảng Cách - Phần 1| Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=GbZxmfrD6j0', videoId: 'GbZxmfrD6j0' },
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Hình Oxyz (Toán 12): Góc Và Khoảng Cách - Phần 2 | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=JeHJAhQxS04', videoId: 'JeHJAhQxS04' }
      ]
    },
    {
      id: '12-2-b17',
      chapterId: '12-2-c5',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 17. Phương trình mặt cầu',
      summary: 'Phương trình chính tắc và khai triển của mặt cầu, vị trí tương đối với mặt phẳng.',
      theory: {
        definition: [
          'Mặt cầu tâm I, bán kính R > 0 là tập hợp các điểm M trong không gian sao cho IM = R.'
        ],
        properties: [
          'Dạng chính tắc: (x - a)^2 + (y - b)^2 + (z - c)^2 = R^2, tâm I(a; b; c), bán kính R.',
          'Dạng khai triển: x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0 là phương trình mặt cầu khi a^2 + b^2 + c^2 - d > 0, khi đó tâm I(a; b; c) và bán kính R = \\sqrt{a^2 + b^2 + c^2 - d}.',
          'Đặt h = d(I, (P)): h > R thì (P) không cắt mặt cầu; h = R thì (P) tiếp xúc mặt cầu; h < R thì (P) cắt mặt cầu theo đường tròn bán kính r = \\sqrt{R^2 - h^2}.'
        ],
        notes: [
          'Ở dạng khai triển, hệ số của x^2, y^2, z^2 phải bằng nhau (cần chia đưa về hệ số 1 trước khi tìm tâm và bán kính).'
        ],
        examples: [
          'Ví dụ 1: Mặt cầu x^2 + y^2 + z^2 - 2x + 4y - 6z - 11 = 0 có tâm I(1; -2; 3) và R = \\sqrt{1 + 4 + 9 + 11} = 5.',
          'Ví dụ 2: Tiếp diện của mặt cầu trên tại M(4; 2; 3) có pháp tuyến \\vec{IM} = (3; 4; 0), phương trình 3x + 4y - 20 = 0.'
        ],
        extension: [
          'Ứng dụng mô hình mặt cầu trong định vị GPS và xác định vị trí địa lí trên Trái Đất theo kinh độ, vĩ độ.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 3. Phương Trình Mặt Cầu - Hình Oxyz (Full Dạng) - Toán 12 | Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=D3TjlXqPaz0', videoId: 'D3TjlXqPaz0' }
      ]
    },

    // ---------- TOÁN 12 – TẬP 2 | CHƯƠNG VI ----------
    {
      id: '12-2-b18',
      chapterId: '12-2-c6',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 18. Xác suất có điều kiện',
      summary: 'Định nghĩa xác suất có điều kiện, công thức nhân xác suất và tính chất biến cố độc lập.',
      theory: {
        definition: [
          'Xác suất của biến cố A tính khi biết biến cố B đã xảy ra gọi là xác suất có điều kiện của A với điều kiện B, kí hiệu P(A|B). Nếu P(B) > 0: P(A|B) = \\frac{P(AB)}{P(B)}; khi đồng khả năng: P(A|B) = \\frac{n(AB)}{n(B)}.'
        ],
        properties: [
          'Công thức nhân xác suất: P(AB) = P(B)\\cdot P(A|B) = P(A)\\cdot P(B|A).',
          'P(\\bar{A}|B) = 1 - P(A|B); nếu A, B độc lập và P(B) > 0 thì P(A|B) = P(A).'
        ],
        notes: [
          'Nói chung P(A|B) \\neq P(B|A).',
          'Các cụm từ "biết rằng", "trong số những..." thường báo hiệu xác suất có điều kiện.'
        ],
        examples: [
          'Ví dụ 1: Gieo một xúc xắc; biết số chấm chẵn (B = {2; 4; 6}), xác suất số chấm lớn hơn 3 (AB = {4; 6}) là P(A|B) = \\frac{2}{3}.',
          'Ví dụ 2: Hộp có 5 bi đỏ, 3 bi xanh, lấy lần lượt 2 bi không hoàn lại: xác suất cả hai bi đỏ là \\frac{5}{8} \\cdot \\frac{4}{7} = \\frac{5}{14}.'
        ],
        extension: [
          'Dùng sơ đồ hình cây để theo dõi các bước chọn không hoàn lại hoặc phân nhánh điều kiện.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 1. Xác Suất có điều kiện. Công Thức Nhân Xác Suất - Toán 12 (Sgk Mới) || Thầy Nguyễn Phan Tiến', url: 'https://www.youtube.com/watch?v=73Ft8fDSc3c', videoId: '73Ft8fDSc3c' }
      ]
    },
    {
      id: '12-2-b19',
      chapterId: '12-2-c6',
      volumeId: 'toan-12-tap-2',
      title: 'Bài 19. Công thức xác suất toàn phần và công thức Bayes',
      summary: 'Công thức xác suất toàn phần, công thức Bayes và ứng dụng trong bài toán thực tế.',
      theory: {
        definition: [
          'Công thức xác suất toàn phần: với hai biến cố A, B và 0 < P(B) < 1: P(A) = P(B)\\cdot P(A|B) + P(\\bar{B})\\cdot P(A|\\bar{B}).',
          'Công thức Bayes: với P(A) > 0: P(B|A) = \\frac{P(B)\\cdot P(A|B)}{P(B)\\cdot P(A|B) + P(\\bar{B})\\cdot P(A|\\bar{B})}.'
        ],
        properties: [
          'Mở rộng: nếu B_1, B_2, \\dots, B_n là hệ biến cố đầy đủ (đôi một xung khắc và hợp bằng không gian mẫu) thì P(A) = \\sum_{i=1}^n P(B_i)\\cdot P(A|B_i) và P(B_k|A) = \\frac{P(B_k)\\cdot P(A|B_k)}{P(A)}.'
        ],
        notes: [
          'Trên sơ đồ hình cây: nhân xác suất dọc theo từng nhánh, cộng xác suất các nhánh cùng dẫn tới biến cố A.',
          'P(B) là xác suất tiên nghiệm, còn P(B|A) là xác suất hậu nghiệm sau khi đã biết A xảy ra.'
        ],
        examples: [
          'Ví dụ 1: Máy I làm 60% sản phẩm (lỗi 2%), máy II làm 40% (lỗi 3%): P(\\text{lỗi}) = 0,6 \\cdot 0,02 + 0,4 \\cdot 0,03 = 0,024; biết sản phẩm lỗi, xác suất do máy I làm là \\frac{0,012}{0,024} = 0,5.',
          'Ví dụ 2: Tỉ lệ mắc bệnh 1%, xét nghiệm dương tính với 99% người bệnh và 5% người không bệnh: P(\\text{bệnh}|+) = \\frac{0,01 \\cdot 0,99}{0,01 \\cdot 0,99 + 0,99 \\cdot 0,05} = \\frac{1}{6} \\approx 16,7\\%.'
        ],
        extension: [
          'Phân tích kết quả xét nghiệm/kiểm định chất lượng để thấy sự khác biệt giữa xác suất dương tính giả và xác suất thực sự mắc bệnh/lỗi.'
        ]
      },
      videos: [
        { teacher: 'Thầy Nguyễn Phan Tiến', title: 'Bài 2. Công Thức Xác Suất Toàn Phần. Công Thức Bayes (Full Dạng) - Toán 12 (Sgk Mới) || Thầy Tiến', url: 'https://www.youtube.com/watch?v=n7bUihWfW4w', videoId: 'n7bUihWfW4w' }
      ]
    }
  ]
};
const rawData = window.CurriculumData || {};
const rawVolumes = rawData.volumes || [];
const rawChapters = rawData.chapters || [];
const rawLessons = rawData.lessons || [];

function formatTheoryText(theory) {
  if (!theory) return "";
  if (typeof theory === "string") return theory;
  if (Array.isArray(theory)) return theory.join("\n\n");

  const labels = {
    definition: "Định nghĩa",
    properties: "Tính chất",
    notes: "Lưu ý",
    examples: "Ví dụ",
    extension: "Mở rộng"
  };

  return Object.keys(labels)
    .map((key) => {
      const val = theory[key];
      if (!val) return "";
      const items = Array.isArray(val) ? val.join("\n• ") : String(val);
      return `【${labels[key]}】\n• ${items}`;
    })
    .filter(Boolean)
    .join("\n\n");
}

window.CURRICULUM = {
  ...rawData,
  groups: rawVolumes.map((v) => ({
    ...v,
    name: v.label || v.name || v.title || "",
    shortName: v.label || v.id || "SGK"
  })),
  topics: rawLessons.map((l) => {
    const formattedTheory = formatTheoryText(l.theory);
    return {
      ...l,
      name: l.title || l.name || "",
      groupId: l.volumeId || l.groupId || "",
      chapter:
        (rawChapters.find((c) => c.id === l.chapterId)?.title) ||
        l.chapter ||
        l.chapterId ||
        "",
      theory: formattedTheory,
      content: l.content || formattedTheory,
      summaryText: l.summaryText || formattedTheory
    };
  })
};