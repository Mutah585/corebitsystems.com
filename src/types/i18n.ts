// Тип словаря для всех языков
export interface Dictionary {
  home: {
    title: string
    subtitle: string
    cta?: string
  }
  stats?: Record<string, string | number>
  about?: Record<string, string>
  services?: Record<string, string>
  contact?: Record<string, string>
  nav?: Record<string, string>
  footer?: Record<string, string>
}