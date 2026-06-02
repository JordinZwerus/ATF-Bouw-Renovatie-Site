import { getRequestConfig } from 'next-intl/server';
import messages from '../messages/nl.json';

export default getRequestConfig(async () => ({
  locale: 'nl',
  messages,
}));
