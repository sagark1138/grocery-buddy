import licensesJson from './licenses.json'

export interface LicensePackage {
  name: string
  version: string
  license: string
  repository?: string
  textId?: string
}

interface LicenseData {
  generatedAt: string | null
  packages: LicensePackage[]
  texts: Record<string, string>
}

const data = licensesJson as LicenseData

export const licensePackages = data.packages

export const packageId = (pkg: LicensePackage) => `${pkg.name}@${pkg.version}`

export function findLicensePackage(id: string): LicensePackage | undefined {
  return data.packages.find((pkg) => packageId(pkg) === id)
}

export function licenseTextFor(pkg: LicensePackage): string | undefined {
  return pkg.textId ? data.texts[pkg.textId] : undefined
}
