export function getRoleHomePath(role: string): string {
  if (role === "RECYCLING_CENTER") {
    return "/center";
  }

  return `/${role.toLowerCase()}`;
}
