
const STORAGE_KEY = 'articly_subscriptions';

export const subscribeEmail = (email: string): void => {
  const subs = getSubscriptions();
  if (!subs.includes(email)) {
    subs.push(email);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
  }
};

export const getSubscriptions = (): string[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const isSubscribed = (email: string): boolean => {
  return getSubscriptions().includes(email);
};
