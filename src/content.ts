const trainerize = 'https://www.trainerize.me/profile/banxperformance/'
export const instagram = 'https://www.instagram.com/coachbanx/'
export const threads = 'https://www.threads.com/@coachbanx'
export const consultation = trainerize + '?planGUID=73df8f8756ae43fbbfd90f1172cee3d1'
export const aboutBanks = 'https://www.kngdmsp.com/about'

export const navigation = [
  { path: '/', label: 'Home' },
  { path: '/personal-training', label: 'Personal Training' },
  { path: '/performance-training', label: 'Performance Training' },
  { path: '/testimonials', label: 'Testimonials' },
  { path: '/contact', label: 'Contact' },
]

const kngdm = 'https://elite.thekngdmsp.com/packages/'

export const personalTraining = [
  { sessions: 4, price: '$480', priceNote: '/ month', perSession: '$120 / session', detail: 'One coached session each week — consistent strength work with room to recover.', url: kngdm + '89863/purchase/' },
  { sessions: 8, price: '$800', priceNote: '/ month', perSession: '$100 / session', detail: 'Two coached sessions each week — more frequency for faster progress.', url: kngdm + '89864/purchase/' },
  { sessions: 12, price: '$1,020', priceNote: '/ month', perSession: '$85 / session', detail: 'Three coached sessions each week — a serious training rhythm.', url: kngdm + '89865/purchase/' },
  { sessions: 16, price: '$1,120', priceNote: '/ month', perSession: '$70 / session', detail: 'Four coached sessions each week — maximum coaching and accountability.', url: kngdm + '89866/purchase/' },
]

export const performanceTraining = [
  { name: 'Single Session', price: '$200', priceNote: '/ session', detail: 'One hand-coached session. Pay per visit, no commitment.', url: kngdm + '30019/purchase/' },
  { name: '5-Pack', price: '$150', priceNote: '/ session', detail: '5 sessions · $750 total', url: kngdm + '36290/purchase/' },
  { name: '10-Pack', price: '$125', priceNote: '/ session', detail: '10 sessions · $1,250 total', url: kngdm + '47679/purchase/' },
  { name: '20-Pack', price: '$110', priceNote: '/ session', detail: '20 sessions · $2,200 total', url: kngdm + '39041/purchase/' },
]

export const onlineTraining = { name: 'Online Training', detail: 'Custom programming and coaching from Coach Banks through Trainerize — train anywhere, on your schedule.', url: trainerize + '?planGUID=37c544c1cb3f4f2bb2f1b1a2c7ecd322&mode=checkout', cta: 'Get started' }

export const memberships = { name: 'Memberships', price: 'From $219', priceNote: '/ month', detail: 'Monthly KNGDM memberships with a set number of hand-coached speed, strength, and skills sessions.', url: 'https://www.kngdmsp.com/memberships', cta: 'View memberships' }

export const performanceIncludes = ['Hand-coached every rep', 'Custom phasing', 'Coaching committed to you']

export const testimonials = [
  { name: 'Alex', quote: 'He listens carefully, adjusts in real time, and tailors programming to my specific goals.' },
  { name: 'Amy', quote: 'My main goal was to build all-around strength, and I’ve worked with a lot of trainers before, but none have helped me make progress like Banks has.' },
  { name: 'James', quote: 'I appreciate his attention to form and technique, which has helped me gain confidence in my abilities.' },
]
