import { icons, type IconName } from './icons.data'

export function Icon({ name, size = 24, className, label }: { name: IconName; size?: number; className?: string; label?: string }) {
  const icon = icons[name]
  const [, , width, height] = icon.viewBox.split(' ').map(Number)
  const stroke = icon.stroke
    ? { stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
    : {}
  return <svg className={`icon${className ? ` ${className}` : ''}`} width={size} height={(size * height) / width} viewBox={icon.viewBox} fill="none" {...stroke}
    {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} dangerouslySetInnerHTML={{ __html: icon.body }} />
}
