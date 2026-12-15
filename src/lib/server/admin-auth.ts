export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_USERNAME?.length && process.env.ADMIN_PASSWORD?.length,
  );
}

export function verifyAdminCredentials(
  username: string,
  password: string,
): boolean {
  if (!isAdminAuthConfigured()) {
    return false;
  }
  return (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  );
}