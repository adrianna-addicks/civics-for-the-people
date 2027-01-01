import type { BoardVote } from './colleges'
import type { City, Source } from './council'

/** A vote by a state university board. `cities` means it’s about a school in or next to those cities. Without it, the vote covers every school the board runs. */
export interface RegentVote extends BoardVote { cities?: City[] }

const s = (label: string, url: string): Source => ({ label, url })
/** `page` is the page of the PDF, which is one more than the number printed on it. */
const min = (on: string, file: string, page: number) => s(`UT minutes, ${on}, PDF page ${page}`, `https://www.utsystem.edu/sites/default/files/offices/board-of-regents/board-meetings/board-minutes/${file}.pdf#page=${page}`)
const AUG26 = (p: number) => min('Aug. 13, 2026', '8-2026Meeting1266', p), MAY26 = (p: number) => min('May 21, 2026', '5-2026Meeting1264', p), FEB26 = (p: number) => min('Feb. 19, 2026', '2-2026Meeting1262', p)
const AUG25 = (p: number) => min('Aug. 21, 2025', '8-2025Meeting1260', p), MAY25 = (p: number) => min('May 8, 2025', '5-2025Meeting1253', p), FEB25 = (on: string, p: number) => min(on, '2-2025Meeting1250', p), NOV24 = (p: number) => min('Nov. 21, 2024', '11-2024Meeting1248', p)

/** How the minutes report the result. They never list regents’ votes by name. */
type Said = [string, string]
const ALL: Said = ['Everyone there voted yes.', 'The minutes don’t list each regent.']
const TOGETHER: Said = ['Everyone there voted yes.', 'They passed this in one vote with other items.']
const PASSED: Said = ['It passed.', 'The minutes don’t give a count.']
const BUNDLE: Said = ['It passed.', 'They passed this in one vote with dozens of other items. The minutes don’t give a count.']

const FREEZE = s('Texas Tribune, May 27, 2026', 'https://www.texastribune.org/2026/05/27/abbott-texas-college-tuition-freeze-2026')
const ABBOTT = 'Six days later, Governor Greg Abbott told Texas colleges not to raise undergraduate tuition or fees for 2026–27.'

/** UT System, August 2024 to August 2026. */
export const UT_VOTES: RegentVote[] = [
  // San Antonio
  { cities: ['San Antonio'], on: '2024-08-22', title: 'Combine UTSA and UT Health San Antonio', about: 'This started the merger of the university and the health school into one UT San Antonio. The regents also said they planned to make Taylor Eighmy president of the combined school.', uncounted: ALL, sources: [min('Aug. 22, 2024', '8-2024Meeting1247', 129)] },
  { cities: ['San Antonio'], on: '2026-05-21', title: 'Raise some student fees at UT San Antonio', about: `For 2026–27, the medical fee goes from $43.10 to $45 a semester and the ID card fee from $3 to $6. The student services fee tops out at $228 a semester, up from $222.12. ${ABBOTT} UT San Antonio’s page of 2026–27 fees lists the higher amounts.`, uncounted: PASSED, sources: [MAY26(109), FREEZE, s('UT San Antonio, 2026–27 fee changes', 'https://www.utsa.edu/financialaffairs/services/fiscal-services/tuition-fees/tuition-and-fee-changes.html')] },
  { cities: ['San Antonio'], on: '2025-05-08', title: 'Open a college for AI and cybersecurity', about: 'UT San Antonio’s College of AI, Cyber and Computing puts computer science, computer engineering, cybersecurity and statistics in one place.', uncounted: TOGETHER, sources: [MAY25(79), MAY25(103)] },
  // Austin
  { cities: ['Austin'], on: '2026-08-13', title: 'Borrow $1 billion to start a new UT hospital', about: 'It pays for the first part of the UT Dell Medical Center: early work and getting the site ready. The hospital is going on UT land in North Austin, not downtown where the Erwin Center was. UT plans to pay the loan back with money from patient care.', uncounted: TOGETHER, sources: [AUG26(44), AUG26(57), FEB26(3)] },
  { cities: ['Austin'], on: '2026-05-21', title: 'Spend $300 million on repairs at UT Austin', about: 'That’s $100 million a year for three years. A 2025 report found $920 million in repairs that UT Austin had put off and had no money set aside for.', uncounted: PASSED, sources: [MAY26(113)] },
  { cities: ['Austin'], on: '2026-02-19', title: 'Start a School of Computing at UT Austin', about: 'It puts computer science, statistics and information studies together in one school. Five people spoke about it before the vote.', uncounted: TOGETHER, sources: [FEB26(10), FEB26(54)] },
  // The Valley
  { cities: ['McAllen', 'Brownsville'], on: '2026-05-21', title: 'Raise student fees at UTRGV', about: `For somebody taking 12 hours or more, the university services fee could go from $457.20 to $840 a semester in 2026–27. The athletics fee could go from $346 to $378, then to $414 a year later. ${ABBOTT} It’s unclear whether UTRGV is charging the higher fees.`, uncounted: PASSED, sources: [MAY26(109), FREEZE] },
  { cities: ['McAllen', 'Brownsville'], on: '2026-05-21', title: 'Rewrite UTRGV’s mission statement', about: 'The old one said the school would transform “the Rio Grande Valley, the Americas, and the world.” The new one is shorter and says it serves “the Rio Grande Valley and beyond.” Six people spoke about it before the vote.', uncounted: TOGETHER, sources: [MAY26(11), MAY26(50)] },
  { cities: ['McAllen'], on: '2024-11-21', title: 'Plan $55 million in work on UTRGV’s football stadium', about: 'Vackar Stadium is in Edinburg. The first $33 million was for locker rooms, suites and a 2,000-seat section. UT borrows the money and plans to pay it back with things like event rentals, naming rights and athletics fees.', uncounted: TOGETHER, sources: [NOV24(51), NOV24(67)] },
  { cities: ['Brownsville'], on: '2025-02-20', title: 'Turn an old elementary into UTRGV’s art school', about: 'UT bought the former Longoria Elementary in Brownsville. This set aside $39 million in borrowed money to fix it up. The art school was renting space from Texas Southmost College.', uncounted: TOGETHER, sources: [FEB25('Feb. 20, 2025', 104), FEB25('Feb. 20, 2025', 113)] },
  // Houston
  { cities: ['Houston'], on: '2026-05-21', title: 'Plan a $3 billion MD Anderson building', about: 'The plan grew from $160 million to $2.99 billion. It adds a 25-floor building for patients and a radiation center. About $1.8 billion would come from what the hospital earns and $1.2 billion from borrowing. The final design and the spending needed another vote after this one.', uncounted: TOGETHER, sources: [MAY26(46), MAY26(50)] },
  { cities: ['Houston'], on: '2025-02-19', title: 'Team up with Texas Children’s on cancer care for kids', about: 'This let MD Anderson and Texas Children’s Hospital start a joint program. The terms were discussed in a closed meeting, and the minutes don’t say how much MD Anderson is putting in.', uncounted: ALL, sources: [FEB25('Feb. 19, 2025', 4)] },
  // Dallas
  { cities: ['Dallas'], on: '2026-02-19', title: 'Run the state’s new mental health hospital in Dallas', about: 'The state owns the Texas Behavioral Health Center and pays UT Southwestern to run it. The deal is for about $130 million through August 2027 and can be renewed. The hospital opened in June 2026 and is planned for 292 beds.', uncounted: BUNDLE, sources: [FEB26(123), FEB26(55), s('UT Southwestern, June 2026', 'https://www.utsouthwestern.edu/ctplus/stories/2026/tbhc-opening.html')] },
  { cities: ['Dallas'], on: '2026-08-13', title: 'Borrow $23 million for a UT Dallas research building', about: 'It’s about 36,000 square feet next to one just like it in Richardson. The offices get finished first and the labs later.', uncounted: TOGETHER, sources: [AUG26(48), AUG26(57)] },
  // Fort Worth
  { cities: ['Fort Worth'], on: '2026-02-19', title: 'Build UT Arlington’s first west Fort Worth classrooms', about: 'This set aside $149.5 million for the first classroom building at UTA West, off Interstate 30 at Walsh Ranch.', uncounted: TOGETHER, sources: [FEB26(25), FEB26(54)] },
  { cities: ['Fort Worth'], on: '2025-05-08', title: 'Build a cancer treatment center in Fort Worth', about: 'UT Southwestern’s $177 million building is for radiation treatment. About $127 million is borrowed and gets paid back by the hospital. The other $50 million is from donors.', uncounted: TOGETHER, sources: [MAY25(98), MAY25(100), MAY25(103)] },
  { cities: ['Fort Worth'], on: '2026-05-21', title: 'Raise the athletics fee at UT Arlington', about: `The most a student would pay goes from $115 to $150 a semester in 2026–27. ${ABBOTT} It’s unclear whether UT Arlington is charging the higher fee.`, uncounted: PASSED, sources: [MAY26(109), FREEZE] },
  // El Paso
  { cities: ['El Paso'], on: '2026-02-19', title: 'Build new student housing at UTEP', about: 'This set aside $102 million. Most of it is borrowed, and UT expects rent to pay it back.', uncounted: TOGETHER, sources: [FEB26(38), FEB26(54)] },
  { cities: ['El Paso'], on: '2026-02-19', title: 'Put $65 million toward a UTEP Student Success Building', about: 'The money comes from a state university fund, not from student fees.', uncounted: BUNDLE, sources: [FEB26(139), FEB26(55)] },
  { cities: ['El Paso'], on: '2025-08-21', title: 'Raise UTEP’s student union fee', about: 'It’s $120 a semester for 2026–27 and can go up to $150 in fall 2027. It pays to tear down the old union and build a new one. Students voted for the increase in September 2024.', uncounted: TOGETHER, sources: [AUG25(60), AUG25(80), s('UTEP fees, 2026–27', 'https://www.utep.edu/vpba/student-business-services/home/tuition/2026/summary-of-tuition-in-person-2026-fall.pdf')] },
  // Laredo
  { cities: ['Laredo'], on: '2026-05-21', title: 'Build a $60 million UT building in Laredo', about: 'It’s going up at the UT Education and Research Center, with classrooms and labs for dental hygiene and medical lab students. The third floor stays empty for now so there’s room to grow.', uncounted: TOGETHER, sources: [MAY26(23), MAY26(50)] },
  // Every school
  { on: '2026-08-13', title: 'Pass the 2026–27 budget', about: 'UT plans to spend $36.6 billion, which is 9.9% more than the year before. It covers all of UT’s universities and hospitals.', uncounted: ALL, sources: [AUG26(67), AUG26(75)] },
  { on: '2026-02-19', title: 'Set rules for teaching controversial topics', about: 'Professors have to present different views fairly and let students question them. Board chair Kevin Eltife said general classes should give students enough choices that nobody has to study “unnecessary controversial subjects.” Ten people spoke before the vote, including State Rep. Donna Howard.', uncounted: PASSED, sources: [FEB26(67), FEB26(5)] },
  { on: '2025-08-21', title: 'Keep tuition the same for two years', about: 'This is for undergraduates from Texas, for 2025–26 and 2026–27. It covers tuition and school fees, but not things like athletics and medical fees.', uncounted: PASSED, sources: [AUG25(152), MAY26(108)] },
  { on: '2025-08-21', title: 'Replace faculty senates with advisory groups', about: 'A 2025 state law ended faculty senates on September 1, 2025, unless the regents brought them back. The regents let each university’s president set up an advisory group instead.', uncounted: PASSED, sources: [AUG25(155)] },
  { on: '2025-08-21', title: 'Limit protests on campus', about: 'The rules follow a 2025 state law. They ban camping and protests from 10 p.m. to 8 a.m., and limit sound equipment during class hours. UT students sued, and in October 2025 a federal judge blocked parts of it. An appeals court heard the case in October 2026. This site hadn’t found a ruling as of January 1, 2027.', uncounted: BUNDLE, sources: [AUG25(80), AUG25(185), s('Texas Tribune, Oct. 2026', 'https://www.texastribune.org/2026/10/06/texas-college-campus-protest-first-amendment-lawsuit/')] },
  { on: '2024-11-21', title: 'Cover tuition for families making under $100,000', about: 'The regents set a goal: every UT university covers tuition and required fees for Texas undergraduates whose families make $100,000 or less. Schools can set the limit higher. It pays what other grants don’t. Students have to go full time.', uncounted: TOGETHER, sources: [NOV24(33), NOV24(34), NOV24(67)] },
]
