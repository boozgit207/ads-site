'use client';

import dynamic from 'next/dynamic';
import HashScrollHandler from './HashScrollHandler';

const ChatBot = dynamic(() => import('./chatbot/ChatBot'), {
  ssr: false,
  loading: () => null,
});

export default function ClientExtras() {
  return (
    <>
      <HashScrollHandler />
      <ChatBot />
    </>
  );
}
