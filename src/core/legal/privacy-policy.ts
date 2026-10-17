export interface PolicySection {
  title: string
  body: string
}

// Template text: replace the bracketed placeholders and have it reviewed before release.
export const PRIVACY_POLICY = {
  version: '1.0',
  effectiveDate: '2026-01-01',
  sections: [
    {
      title: 'Overview',
      body: 'This app keeps your data on your device first and syncs it to your account when you are signed in and online. [Company name] is responsible for your data.',
    },
    {
      title: 'Data we collect',
      body: 'Account data: your email address and a hashed password, used to sign you in.\n\nContent you create: your items, including deleted items kept for 30 days in Recently Deleted.\n\nTechnical data: sync timestamps used to keep your devices consistent.',
    },
    {
      title: 'Where your data is stored',
      body: "On your device, your items are stored in the app's private storage. When signed in, your items and account are also stored with our backend provider, Supabase, protected by per-user access rules. Guest data never leaves your device.",
    },
    {
      title: 'Analytics and tracking',
      body: 'The app does not include advertising or third-party analytics.',
    },
    {
      title: 'Your controls',
      body: 'Export: Settings > Export Data creates an encrypted copy of your items.\n\nDelete: Settings > Clear All Data removes your items, and Delete Account permanently removes your account and all stored data.',
    },
    {
      title: 'Data retention',
      body: 'Items you delete stay in Recently Deleted for 30 days and are then removed. Deleting your account removes your data from our servers.',
    },
    {
      title: 'Contact',
      body: 'Questions about privacy: [privacy@example.com].',
    },
  ],
} satisfies {
  version: string
  effectiveDate: string
  sections: PolicySection[]
}
