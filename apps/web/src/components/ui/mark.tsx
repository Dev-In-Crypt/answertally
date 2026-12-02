import { cn } from "@/lib/utils";

/**
 * Знак продукта: две галочки на плитке, те же, что вместо «w» в надписи
 * AnswerTally (декабрь 2026, сменили скобки [•]).
 *
 * Tally — подсчёт отметок, а галочка — «назван в ответе». Галочки — обводка с
 * острыми углами, а не скругление: так они ближе к срезам Inter. Та же
 * геометрия лежит в app/icon.svg и на картинке превью — правится вместе.
 *
 * Цвет берётся из акцента темы, а не задан жёстко: в клиентском отчёте акцент
 * подменяется цветом агентства, и знак туда не попадает вовсе — но если
 * когда-нибудь попадёт, он не должен спорить с чужим брендом.
 */
export const CHECKS_PATH = "M4.5 16.3 L9.1 22.5 L16 10.1 M16.8 16.9 L20.2 22.5 L27.5 9.5";
export const CHECKS_STROKE = 3.2;

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-6 shrink-0", className)}>
      <rect width="32" height="32" rx="7" className="fill-primary" />
      <path
        className="stroke-primary-foreground"
        fill="none"
        strokeWidth={CHECKS_STROKE}
        d={CHECKS_PATH}
      />
    </svg>
  );
}
