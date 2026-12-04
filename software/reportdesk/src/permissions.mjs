// Fictional ReportDesk authorization rules. No production software was copied.
export function canExport(role) {
  return ['admin', 'analyst'].includes(role);
}

export function assertExportAccess(user, workspaceId) {
  if (user.workspaceId !== workspaceId || !canExport(user.role)) {
    throw new Error('EXPORT_ACCESS_DENIED');
  }
}
