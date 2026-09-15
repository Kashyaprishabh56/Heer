import { expect, test, type Locator, type Page } from '@playwright/test'

type Route = 'home' | 'memories' | 'diary' | 'letter' | 'final-surprise'

const routes: Record<Route, { heading: RegExp; content: RegExp }> = {
  home: {
    heading: /Heer, you make every ordinary day feel like a khwaab\./i,
    content: /a love letter in five little chapters/i,
  },
  memories: {
    heading: /The memories I keep coming back to\./i,
    content: /Some stories are made of grand moments\./i,
  },
  diary: {
    heading: /A few pages from my heart\./i,
    content: /Six pages, written straight from the heart\./i,
  },
  letter: {
    heading: /A letter with my whole heart in it\./i,
    content: /There is a letter inside\./i,
  },
  'final-surprise': {
    heading: /One last page\.\s*One important question\./i,
    content: /There is a song waiting for you, too\./i,
  },
}

const galleryCaptions = [
  'A little chai, a lot of us',
  'Same road, better together',
  'Under a thousand flowers',
  'The quiet kind of forever',
  'The way you look at me',
  'Our own little movie',
]

const videoTitles = [
  'A moment worth replaying',
  'Keep this one close',
]

/** Open the client-side route and dismiss the deliberate music/autoplay gate. */
async function openExperience(page: Page, route: Route = 'home') {
  const hash = route === 'home' ? '#/' : `#/${route}`
  await page.goto(`/${hash}`)
  await expect(page.getByRole('button', { name: 'Open your surprise' })).toBeVisible()
  await page.getByRole('button', { name: 'Open your surprise' }).click()
  await expect(page.getByRole('button', { name: /(?:Play|Pause) Hawa Banke/i })).toBeVisible()
}

async function expectImageLoaded(image: Locator) {
  await image.scrollIntoViewIfNeeded()
  await expect(image).toBeVisible()
  await expect
    .poll(
      () => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0),
      { message: 'Expected image to finish loading with a natural width.' },
    )
    .toBe(true)
}

async function expectMetadataLoaded(video: Locator) {
  await video.scrollIntoViewIfNeeded()
  await expect(video).toBeVisible()

  const state = await video.evaluate(async (element: HTMLVideoElement) => {
    if (element.readyState < HTMLMediaElement.HAVE_METADATA) {
      await new Promise<void>((resolve, reject) => {
        const timeout = window.setTimeout(() => {
          cleanup()
          reject(new Error('Timed out waiting for video metadata.'))
        }, 12_000)

        const cleanup = () => {
          window.clearTimeout(timeout)
          element.removeEventListener('loadedmetadata', onLoadedMetadata)
          element.removeEventListener('error', onError)
        }

        const onLoadedMetadata = () => {
          cleanup()
          resolve()
        }

        const onError = () => {
          cleanup()
          reject(new Error(`Video failed to load (media error ${element.error?.code ?? 'unknown'}).`))
        }

        element.addEventListener('loadedmetadata', onLoadedMetadata, { once: true })
        element.addEventListener('error', onError, { once: true })
        element.load()
      })
    }

    return {
      duration: element.duration,
      errorCode: element.error?.code ?? null,
      readyState: element.readyState,
    }
  })

  expect(state.errorCode).toBeNull()
  expect(state.readyState).toBeGreaterThanOrEqual(1)
  expect(Number.isFinite(state.duration)).toBe(true)
}

test('all five hash routes show their chapter heading and content after opening the gate', async ({ page }) => {
  await openExperience(page)

  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  const routeLinks: Array<[Route, string]> = [
    ['home', 'Home'],
    ['memories', 'Memories'],
    ['diary', 'Diary'],
    ['letter', 'Letter'],
    ['final-surprise', 'Final surprise'],
  ]

  for (const [route, label] of routeLinks) {
    if (route !== 'home') {
      await navigation.getByRole('link', { name: label, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`#/${route}$`))
    } else {
      await expect(page).toHaveURL(/#\/$/)
    }

    await expect(page.getByRole('heading', { name: routes[route].heading })).toBeVisible()
    await expect(page.getByText(routes[route].content)).toBeVisible()
  }
})

test('memory gallery images, video metadata, and both songs are available', async ({ page }) => {
  await openExperience(page, 'memories')
  await expect(page.getByRole('heading', { name: routes.memories.heading })).toBeVisible()

  const gallery = page.getByLabel('Photo memories')
  const cards = gallery.getByRole('button')
  await expect(cards).toHaveCount(galleryCaptions.length)

  for (const caption of galleryCaptions) {
    const card = gallery.getByRole('button', { name: `Open photo: ${caption}` })
    await expectImageLoaded(card.getByRole('img'))
  }

  for (const title of videoTitles) {
    await expectMetadataLoaded(page.getByLabel(title))
  }

  const audioResponses = await page.evaluate(async () => {
    const paths = ['./media/hawa-banke.mp3', './media/khaab.mp3']
    return Promise.all(paths.map(async (path) => ({ path, status: (await fetch(path)).status })))
  })

  for (const response of audioResponses) {
    expect(response.status, `${response.path} should return HTTP 200`).toBe(200)
  }
})

test('the diary turns forward and backward through its saved chapters', async ({ page }) => {
  await openExperience(page, 'diary')

  const diary = page.getByRole('region', { name: /Dear Diary,/i })
  await expect(diary.getByText('Chapter 1 of 6', { exact: true })).toBeVisible()
  await expect(diary.getByRole('button', { name: 'Read the previous diary chapter' })).toBeDisabled()
  await expect(diary).toContainText(/Spider-Man wala joke/i)

  await diary.getByRole('button', { name: 'Read the next diary chapter' }).click()
  await expect(diary.getByText('Chapter 2 of 6', { exact: true })).toBeVisible()
  await expect(diary).toContainText(/meri feelings tumhare liye kabhi kam nahi huin/i)

  await diary.getByRole('button', { name: 'Read the previous diary chapter' }).click()
  await expect(diary.getByText('Chapter 1 of 6', { exact: true })).toBeVisible()
  await expect(diary).toContainText(/tum khul ke hanshi thi/i)
})

test('the letter can be unsealed to reveal the proposal', async ({ page }) => {
  await openExperience(page, 'letter')

  await expect(page.getByRole('heading', { name: 'There is a letter inside.' })).toBeVisible()
  await page.getByRole('button', { name: 'Unseal my letter' }).click()

  const letter = page.getByRole('article', { name: 'Love letter for Heer' })
  await expect(letter).toBeVisible()
  await expect(letter).toContainText(/Heer, tumhare bina meri zindagi ka har din ek khwaab jaisa lagta hai/i)
  await expect(letter).toContainText(/Heer, mujhse shaadi karlo/i)
  await expect(page.getByRole('button', { name: 'Save this for last' })).toBeVisible()
})

test('the final surprise starts Khaab and reveals the proposal', async ({ page }) => {
  await openExperience(page, 'final-surprise')

  await page.getByRole('button', { name: /Play Khaab & open it/i }).click()
  await expect(page.getByRole('heading', { name: /Heer, mujhse shaadi karlo\./i })).toBeVisible()
  await expect(page.getByLabel('Music controls')).toContainText('Khaab')
  await expect(page.getByRole('button', { name: 'A little promise from my heart' })).toBeVisible()
})
