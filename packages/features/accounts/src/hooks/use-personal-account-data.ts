// Stub hook for myproject MVP - simplified account data
export function usePersonalAccountData(userId: string, account?: any) {
  return {
    data: {
      id: userId,
      email: 'user@example.com',
      picture_url: null,
      name: account?.name || 'User',
    },
    isPending: false,
    error: null,
  };
}
