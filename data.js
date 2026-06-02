export const tenants = {
  Amity: {
    CDR: 'https://amityreports.ocubeservices.com:3015/',
    APR: 'https://amityreports.ocubeservices.com:3011/amity',
    AHR: 'https://amityreports.ocubeservices.com:3012/amity'
  },
    Hero: {
    CDR: 'https://amityreports.ocubeservices.com:3015/',
    APR: 'https://amityreports.ocubeservices.com:3011/amity',
    AHR: 'https://amityreports.ocubeservices.com:3012/amity'
  }
};

export const tenantAliases = {
  smity: 'Amity'
};

export function getTenantConfig(tenantName) {
  if (!tenantName) return null;

  const normalizedTenantName = tenantName.toLowerCase();
  const canonicalTenantName = Object.keys(tenants).find(
    tenant => tenant.toLowerCase() === normalizedTenantName
  ) || tenantAliases[normalizedTenantName];

  if (!canonicalTenantName || !tenants[canonicalTenantName]) {
    return null;
  }

  return {
    name: canonicalTenantName,
    reports: tenants[canonicalTenantName]
  };
}

export function getDefaultTenantName() {
  return Object.keys(tenants)[0] || null;
}
