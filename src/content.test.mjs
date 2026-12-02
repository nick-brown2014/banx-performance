import assert from 'node:assert/strict'
import test from 'node:test'
import { aboutBanks, consultation, memberships, navigation, onlineTraining, performanceTraining, personalTraining } from './content.ts'

test('personal training has four monthly packages in order with prices and distinct KNGDM checkouts', () => {
  assert.deepEqual(personalTraining.map(({ sessions }) => sessions), [4, 8, 12, 16])
  assert.deepEqual(personalTraining.map(({ price }) => price), ['$480', '$800', '$1,020', '$1,120'])
  assert.deepEqual(personalTraining.map(({ priceNote }) => priceNote), ['/ month', '/ month', '/ month', '/ month'])
  assert.deepEqual(personalTraining.map(({ perSession }) => perSession), ['$120 / session', '$100 / session', '$85 / session', '$70 / session'])
  assert.deepEqual(personalTraining.map(({ url }) => url), [
    'https://elite.thekngdmsp.com/packages/89863/purchase/',
    'https://elite.thekngdmsp.com/packages/89864/purchase/',
    'https://elite.thekngdmsp.com/packages/89865/purchase/',
    'https://elite.thekngdmsp.com/packages/89866/purchase/',
  ])
})

test('performance training has four packages with distinct KNGDM checkout URLs', () => {
  assert.equal(performanceTraining.length, 4)
  const urls = performanceTraining.map(({ url }) => url)
  assert.equal(new Set(urls).size, 4)
  for (const url of urls) {
    const checkout = new URL(url)
    assert.equal(checkout.origin, 'https://elite.thekngdmsp.com')
    assert.match(checkout.pathname, /^\/packages\/\d+\/purchase\/$/)
  }
})

test('site navigation uses the new page structure', () => {
  const paths = navigation.map(({ path }) => path)
  for (const retired of ['/blog', '/services', '/programs']) {
    assert.ok(!paths.includes(retired), `${retired} should be retired`)
  }
  assert.ok(paths.includes('/testimonials'))
  assert.deepEqual(paths, ['/', '/personal-training', '/performance-training', '/testimonials', '/contact'])
})

test('consultation and about links point to the current Trainerize plan and KNGDM bio', () => {
  assert.equal(consultation, 'https://www.trainerize.me/profile/banxperformance/?planGUID=73df8f8756ae43fbbfd90f1172cee3d1')
  assert.equal(aboutBanks, 'https://www.kngdmsp.com/about')
})

test('online training and memberships boxes link to Trainerize checkout and KNGDM memberships', () => {
  assert.equal(onlineTraining.url, 'https://www.trainerize.me/profile/banxperformance/?planGUID=37c544c1cb3f4f2bb2f1b1a2c7ecd322&mode=checkout')
  assert.equal(memberships.url, 'https://www.kngdmsp.com/memberships')
})
