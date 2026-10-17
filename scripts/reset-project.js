#!/usr/bin/env node

/**
 * Strips the example `items` feature so you can start building your own
 * entities on top of the generic sync, auth, theme and i18n infrastructure.
 *
 * Removed files are moved to ./example by default, or deleted outright when
 * you answer "n" to the prompt.
 */

const fs = require('fs')
const path = require('path')
const readline = require('readline')

const root = process.cwd()
const exampleDir = path.join(root, 'example')

const pathsToRemove = [
  'src/features/items',
  'src/app/(app)/edit',
  'src/app/(app)/deleted.tsx',
  'supabase/migrations/20260101000000_create_items.sql',
]

const homeScreen = `import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Text, View } from 'react-native'

import { useTheme } from '@/core/theme/hooks/useTheme'

export default function Index() {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <>
      <Stack.Screen options={{ title: t('tabs.items') }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: colors.textPrimary }}>
          Start building in src/features
        </Text>
      </View>
    </>
  )
}
`

function ask(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })
  return new Promise((resolve) =>
    rl.question(question, (answer) => {
      rl.close()
      resolve(answer.trim().toLowerCase())
    }),
  )
}

function edit(file, transform) {
  const full = path.join(root, file)
  if (!fs.existsSync(full)) return
  fs.writeFileSync(full, transform(fs.readFileSync(full, 'utf8')))
  console.log(`Updated ${file}`)
}

function removeOrMove(relativePath, shouldMove) {
  const source = path.join(root, relativePath)
  if (!fs.existsSync(source)) return

  if (shouldMove) {
    const target = path.join(exampleDir, relativePath)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.renameSync(source, target)
    console.log(`Moved ${relativePath} -> example/${relativePath}`)
  } else {
    fs.rmSync(source, { recursive: true, force: true })
    console.log(`Deleted ${relativePath}`)
  }
}

async function main() {
  const answer = await ask(
    'Move the example files to /example instead of deleting them? (Y/n): ',
  )
  const shouldMove = answer !== 'n'

  pathsToRemove.forEach((p) => removeOrMove(p, shouldMove))

  edit('src/app/(app)/(tabs)/(home)/index.tsx', () => homeScreen)

  edit('src/app/_layout.tsx', (src) =>
    src
      .split('\n')
      .filter(
        (line) =>
          !line.includes('features/items') &&
          !line.startsWith('// Side-effect: registers the items sync target') &&
          !line.startsWith('// before any screen renders.'),
      )
      .join('\n'),
  )

  edit('src/app/(app)/_layout.tsx', (src) =>
    src
      .replace(/\n\s*<Stack\.Screen name='edit\/\[id\]'[^>]*\/>/, '')
      .replace(/\n\s*<Stack\.Screen\s+name='deleted'[\s\S]*?\/>/, ''),
  )

  edit('src/app/(app)/(tabs)/settings/index.tsx', (src) =>
    src.replace(
      /\n\s*<NavigationLink\s+label=\{t\('settings\.recentlyDeleted'\)\}[\s\S]*?\/>/,
      '',
    ),
  )

  console.log(
    '\nDone. Add your first entity by following "Add a new entity" in the README.',
  )
}

main()
