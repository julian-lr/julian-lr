import en from './en.json'
import es from './es.json'

export type Content = typeof en
export type Lang = 'en' | 'es'

// Typing es as Content makes tsc fail if the two files drift apart
export const content: Record<Lang, Content> = { en, es }
