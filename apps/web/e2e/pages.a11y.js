import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const wcagAaTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

function formatFindings(findings) {
  return findings.flatMap(({ id, impact, help, helpUrl, nodes }) =>
    nodes.map(({ target, failureSummary }) =>
      `- ${id} (${impact}): ${help}\n  Elemento: ${target.join(' ')}\n  ${failureSummary?.replaceAll('\n', '\n  ') ?? ''}\n  ${helpUrl}`,
    ),
  ).join('\n')
}

async function checkAccessibility(page, testInfo) {
  const results = await new AxeBuilder({ page }).withTags(wcagAaTags).analyze()
  const review = formatFindings(results.incomplete)

  await testInfo.attach('wcag-2.2-aa-results', {
    body: JSON.stringify({ violations: results.violations, incomplete: results.incomplete }, null, 2),
    contentType: 'application/json',
  })
  if (review) console.log(`Itens que precisam de revisão manual:\n${review}`)

  expect(
    results.violations.length,
    `Violações automáticas de WCAG 2.2 AA:\n${formatFindings(results.violations) || 'Nenhuma'}`,
  ).toBe(0)
}

for (const { name, path, heading, submit, firstError } of [
  { name: 'login', path: '/login', heading: 'Login', submit: 'Login', firstError: 'Informe seu email ou usuário.' },
  { name: 'cadastro', path: '/cadastro', heading: 'Cadastro', submit: 'Cadastrar', firstError: 'Informe seu nome completo.' },
]) {
  test(`${name}: estado inicial`, async ({ page }, testInfo) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible()
    await checkAccessibility(page, testInfo)
  })

  test(`${name}: erros de validação`, async ({ page }, testInfo) => {
    await page.goto(path)
    await page.getByRole('button', { name: submit, exact: true }).click()
    await expect(page.getByText(firstError)).toBeVisible()
    await checkAccessibility(page, testInfo)
  })
}
