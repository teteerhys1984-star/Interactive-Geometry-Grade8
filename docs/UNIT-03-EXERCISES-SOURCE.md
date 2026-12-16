# Unit 3 Exercises — source map

«تمارين الوحدة الثالثة» — 17 supplied scans, transcribed item by item before any
content file was written.

## Scan inventory

| Scan           | Size (px)   | Printed content                                                       |
| -------------- | ----------- | --------------------------------------------------------------------- |
| `image-1.png`  | 867 × 1009  | Q1 (sub-items ①–⑨, figures for ⑧ and ⑨)                               |
| `image-2.png`  | 1311 × 1059 | Q2 (statements ①–⑦, figure for ⑦), Q3                                 |
| `image-3.png`  | 1684 × 849  | Q4, Q5 (figure), Q6                                                   |
| `image-4.png`  | 1611 × 874  | Q7, **Q9** (the printed number 8 is absent), Q10 (figure)             |
| `image-5.png`  | 1270 × 994  | Q11, Q12, Q13, Q14 (figure)                                           |
| `image-6.png`  | 1210 × 802  | Q15 (hint photo of a set square, parts 1–3)                           |
| `image-7.png`  | 1648 × 1024 | Q16, Q17 (figure and data)                                            |
| `image-8.png`  | 1597 × 690  | Q18 (parts ①–⑤)                                                       |
| `image-9.png`  | 1329 × 982  | Q19 (text, printed student solution with two corrector notes, figure) |
| `image-10.png` | 831 × 982   | Q20 (text, «توجيه», flow chart of boxes)                              |
| `image-11.png` | 1237 × 1000 | Q21 (figure), Q22                                                     |
| `image-12.png` | 1533 × 835  | Q23, Q24                                                              |
| `image-13.png` | 1609 × 957  | Q25, Q26                                                              |
| `image-14.png` | 1525 × 961  | Q27, Q28                                                              |
| `image-15.png` | 1156 × 289  | Q29                                                                   |
| `image-16.png` | 1287 × 928  | **Unit 2** exercises Q22–Q23 — duplicate of `lesson-12`, out of scope |
| `image-17.png` | 1167 × 906  | **Unit 2** exercises Q24 — duplicate of `lesson-12`, out of scope     |

The two last scans belong to the Unit 2 exercise set already implemented in
`lesson-12-*` (Pythagoras / areas). They are not part of Unit 3 and are not
implemented here.

## Numbering

The printed sequence runs from **1 to 29**. Item **8 is absent from the source**
and is deliberately not implemented, not replaced and not renumbered around:
the student sequence is 1, 2, 3, 4, 5, 6, 7, 9, 10, … 29.

**28 main questions are implemented** (29 numbered slots − the absent 8).

Q1 and Q2 print their own numbered sub-items ①–⑨ and ①–⑦; every one of them
remains a sub-item of its green parent question and is never promoted to a main
question.

## Per-question map

Legend: **parts** = printed subordinate labels; **given figure** = a figure the
page prints with the question; **solution figure** = a figure this platform adds
to the Teacher Area.

| Q   | Scan     | Stem / task                                                              | Parts     | Given figure                  | Solution figure | Answer type                             |
| --- | -------- | ------------------------------------------------------------------------ | --------- | ----------------------------- | --------------- | --------------------------------------- |
| 1   | image-1  | MC: one correct of three, for nine situations                            | ①–⑨       | ⑧ and ⑨ (triangles)           | —               | 9 × one-of-three                        |
| 2   | image-2  | Agree / disagree with seven statements                                   | ①–⑦       | ⑦ (schematic, printed values) | —               | 7 × true/false + reason                 |
| 3   | image-2  | Isosceles SRT, M midpoint of [RT]; circumcircle centre O                 | ①②③       | none (student draws)          | yes             | draw, justify, construct                |
| 4   | image-3  | Three farms 30 / 19.5 / 21 m apart; well P equidistant                   | —         | none                          | yes             | construct circumcentre                  |
| 5   | image-3  | ABC right at B, ADE right at D, A–D–C and C–B–E collinear; F = (BA)∩(ED) | —         | yes                           | yes             | proof (orthocentre)                     |
| 6   | image-3  | Triangle AB = 5, BC = 6, CA = 7; draw the three angle bisectors          | —         | none                          | yes             | construction                            |
| 7   | image-4  | Equilateral ABC, circumcircle centre O; centroid                         | ①②        | none                          | yes             | construction + justification            |
| 8   | —        | **ABSENT FROM THE SOURCE — not implemented**                             | —         | —                             | —               | —                                       |
| 9   | image-4  | D, E reflections of A in B and C; G = (DC)∩(BE)                          | ①②        | none                          | yes             | construction + proof                    |
| 10  | image-4  | M outside parallelogram ABCD centre O                                    | 1–4       | yes                           | yes             | median / centroid reasoning             |
| 11  | image-5  | E, F centroids of ABD and CBD                                            | 1–3       | none                          | yes             | equality proof                          |
| 12  | image-5  | I, J, K midpoints of [BC], [BI], [IC]; centroid G                        | 1–2       | none                          | yes             | construction + proof                    |
| 13  | image-5  | Draw ABC, then four remarkable lines from A                              | 4 bullets | none                          | yes             | construction                            |
| 14  | image-5  | Figure with O on the bisectors of B and C                                | 1–2       | yes                           | —               | interpretation                          |
| 15  | image-6  | Altitudes of an obtuse triangle, with the set-square hint                | 1–3, ①②   | hint photo (reference)        | yes             | construction                            |
| 16  | image-7  | Angle bisectors of an obtuse triangle                                    | 1–4       | none                          | yes             | construction                            |
| 17  | image-7  | MNP, medians, MI = 5.4, NI = 2.4, PK = 5.8                               | ①②        | yes                           | —               | numeric + ratio fill-in                 |
| 18  | image-8  | H orthocentre, O circumcentre, reflections of H                          | ①–⑤       | none                          | yes (two)       | construction + property discovery       |
| 19  | image-9  | Parallelogram, (d₁), (d₂), K; printed student solution                   | 1–2       | yes                           | yes             | proof + critique                        |
| 20  | image-10 | Circle, A, B, midpoint I, bisector (d), J                                | 1 task    | flow chart (table)            | yes             | proof by incenter                       |
| 21  | image-11 | Quadrilateral with right angles at A and C; M, N                         | 1–2       | yes                           | yes             | proof (orthocentre)                     |
| 22  | image-11 | BC = 7, BA = 8, angle ABC = 55°; altitudes AH, CK                        | 1–3       | none                          | yes             | construction + angle                    |
| 23  | image-12 | Triangle BCG given; construct A so that G is the centroid of ABC         | —         | none                          | yes             | construction + written steps            |
| 24  | image-12 | AB = 7, AC = 9, angle BAC = 70°; G; parallel through G                   | 1–3       | none                          | yes             | construction + MC, MG                   |
| 25  | image-13 | Parallelogram, E centroid of ABD, parallel through E meets BD at F       | —         | none                          | yes             | construction + proof                    |
| 26  | image-13 | Medial triangle IJK of ABC                                               | 1–5       | none                          | yes             | construction + five proofs              |
| 27  | image-14 | Altitude AH, centroid G, altitude GK of BCG                              | 1–4       | none                          | yes             | construction + parallelism, ratio, area |
| 28  | image-14 | ABC, I midpoint of BC, G; parallels through G meet BC at J and K         | —         | none                          | yes             | construction + proof                    |
| 29  | image-15 | ABC right at A, O the incentre                                           | —         | none                          | yes             | construction + angle proof              |

## Printed wording preserved (not silently repaired)

- Q1 ① prints «$\Delta$ محور $[BC]$» (the symbol Δ, not a named line).
- Q1 ⑨ and Q2 ⑦ are figures only; their prompts refer to «الشكل المجاور» /
  «الشكل المرافق».
- Q2 ⑦ prints **92°** at A, an arc marked **20°** between [BI] and [BC], and
  **25° + 25°** on the two sides of [CI] at C. The 20° arc is ∠IBC, not the whole
  of ∠ABC: from 92° + 50° at A and C we get B = 38°, and ∠ABI = 38° − 20° = 18°,
  so (BI) is _not_ the bisector of B. The printed data are consistent; reading
  20° as the whole of B gives 162°, and reading it as half of B gives 182°, so
  those two readings are what make the data impossible. The platform therefore
  rebuilds the figure schematically from the printed values (all of them, no
  [AI], not to scale) and the Teacher Area answers item ⑦ «غير موافق» from
  B = 38° and ∠ABI = 18° — not from any inconsistency.
- Q17 prints «$NI = 2.4$ cm» while the centroid data only give $MG$ and $PG$
  directly. The printed $NI$ fixes $NP = 4.8$; $NG$ then needs $NJ$, which the
  text does not state. The worked solution computes $MG$, $GI$ and $PG$ from the
  printed data and gives $NG$ as a **measurement on the printed figure**
  ($NG \approx 1.75$ cm in this reconstruction), saying in one line why it is a
  measurement: the length of the median from $N$ is not printed, and the
  median–sides relation is outside this grade. The same sentence is shown to the
  student and to the teacher, so no part of the question is left unanswered.
- Q19 prints its own student solution and two red corrector notes; both are
  source text and are shown to the student, because the task is to correct
  them. The platform's corrected proof is shown to the student inside the
  collapsible «الحل خطوة بخطوة» card — after the attempt, not instead of it —
  and the Teacher Area carries the very same branches.
- Q20 prints its argument as a flow chart of boxes; it is reproduced as a
  table because the content architecture has no flow-chart block.
- Q16/Q15 print «الزاوية $\widehat{BAC}$» style hats; they are kept with
  `\widehat`, never `∠`.
- Q13 prints four bullet instructions without numbers; they stay bullets.

## 9. الحلول — نموذج الوحدة الأولى (تحديث)

كانت الحلول في هذه المجموعة محصورة في مساحة المعلّم، فلا يرى التلميذ منها
شيئاً. أُعيد بناء طبقة الحلول على نموذج الوحدة الأولى (الدروس 5–7):

| الطبقة        | الملف                                            | ما تحتويه                                                                             |
| ------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------- |
| المصدر الواحد | `lesson-17-teacher.ts` · `WORKBOOK`              | لكل سؤال: القاعدة، لماذا، فروع مطابقة للفقرات المطبوعة، النتيجة، التحقق، الخطأ الشائع |
| بطاقة التلميذ | `studentSolutionCard()` في `branch-solutions.ts` | نفس المحتوى داخل `teaching` مطويّة في نهاية الخطوة، مع الأشكال                        |
| سجلّ المعلّم  | `L17_DERIVED_SOLUTIONS`                          | الفروع نفسها + وسوم الحدود (`limitation`)                                             |

البنية الثابتة لكل فرع: `المطلوب → القاعدة → لماذا تنطبق → خطوات مبرَّرة →
النتيجة → التحقق → خطأ شائع`، وهي بنية `BranchSolution` المشتركة بين الوحدات
الثلاث. وبذلك يستحيل أن تختلف صياغة التلميذ عن صياغة المعلّم.

تصحيحات هذه المراجعة: Q1 ⑤ (الجواب والتعليل)، Q1 ⑦ (التعليل)، Q15 ② (تمديد
الضلع) مع إضافة الشكل المفقود، Q23 (خطوة متناقضة)، Q17 (NG قياساً معلناً)،
وضبط ترقيم الفروع في Q16 وQ18 وQ26 وQ27 على ما في المصدر.
