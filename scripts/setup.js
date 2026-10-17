#!/usr/bin/env node

/**
 * One-command project setup:
 *   npm run setup -- <supabase-project-id> [--skip-push]
 *
 * Creates .env, installs dependencies, generates the native projects, links
 * the Supabase project, applies migrations and regenerates database types.
 */

const { spawnSync } = require('child_process')
const fs = require('fs')
const path = require('path')
const readline = require('readline')

const root = process.cwd()
const PROJECT_REF = /^[a-z0-9]{20}$/

const args = process.argv.slice(2)
const skipPush = args.includes('--skip-push')
let projectId = args.find((arg) => !arg.startsWith('--'))

function ask(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })
  return new Promise((resolve) =>
    rl.question(question, (answer) => {
      rl.close()
      resolve(answer.trim())
    }),
  )
}

function run(command, commandArgs) {
  console.log(`\n> ${[command, ...commandArgs].join(' ')}`)
  const result = spawnSync(command, commandArgs, {
    cwd: root,
    stdio: 'inherit',
    // npx and npm are .cmd shims on Windows.
    shell: process.platform === 'win32',
  })

  if (result.error && result.error.code === 'ENOENT') {
    console.error(`\n"${command}" was not found on your PATH.`)
    if (command === 'supabase') {
      console.error(
        'Install the Supabase CLI: https://supabase.com/docs/guides/cli',
      )
    }
    process.exit(1)
  }
  if (result.status !== 0) {
    console.error(
      `\nSetup stopped: "${command} ${commandArgs.join(' ')}" failed.`,
    )
    process.exit(result.status ?? 1)
  }
}

function createEnvFile(id) {
  const source = path.join(root, 'env.example')
  const target = path.join(root, '.env')

  if (fs.existsSync(target)) {
    console.log('\n.env already exists, leaving it unchanged.')
    return
  }
  if (!fs.existsSync(source)) {
    console.error('\nenv.example not found, cannot create .env.')
    process.exit(1)
  }

  const contents = fs
    .readFileSync(source, 'utf8')
    .replace(
      /^EXPO_PUBLIC_SUPABASE_URL=.*$/m,
      `EXPO_PUBLIC_SUPABASE_URL=https://${id}.supabase.co`,
    )
  fs.writeFileSync(target, contents)
  console.log('\nCreated .env from env.example.')
}

async function main() {
  if (!projectId) {
    projectId = await ask('Supabase project id (Project Settings > General): ')
  }
  if (!PROJECT_REF.test(projectId)) {
    console.error(
      `\n"${projectId}" is not a valid Supabase project id (20 lowercase letters or digits).`,
    )
    process.exit(1)
  }

  createEnvFile(projectId)
  run('npx', ['expo', 'install'])
  run('npx', ['expo', 'prebuild', '--no-install'])
  run('supabase', ['link', '--project-ref', projectId])
  // Types are generated from the linked project, so its schema must exist first.
  if (!skipPush) run('supabase', ['db', 'push'])
  run('npm', ['run', 'gen:types'])

  console.log(
    '\nDone. Add your publishable key to .env (Project Settings > API), then run: npm run ios',
  )
}

main()
