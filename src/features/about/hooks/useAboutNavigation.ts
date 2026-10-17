import { router } from 'expo-router'

import { packageId, type LicensePackage } from '@/core/legal/licenses'

export function useAboutNavigation() {
  return {
    goToPrivacy: () => router.navigate('/legal/privacy'),
    goToLicenses: () => router.navigate('/legal/licenses'),
    openLicense: (pkg: LicensePackage) =>
      router.navigate({
        pathname: '/legal/license/[name]',
        params: { name: packageId(pkg) },
      }),
  }
}
