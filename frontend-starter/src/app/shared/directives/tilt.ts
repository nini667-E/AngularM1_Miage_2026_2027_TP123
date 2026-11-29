import { Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Inclinaison 3D d'une carte qui suit la souris (V2, étape 8), comme une
 * carte qu'on tourne dans la lumière. L'élément reçoit deux variables CSS,
 * --rx et --ry (en degrés), que sa feuille de style utilise dans un
 * `transform`. Rien au tactile, ni si le système demande de réduire les
 * animations.
 */
@Directive({
  selector: '[cvTilt]',
  host: {
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'reset()',
    '(blur)': 'reset()',
  },
})
export class TiltDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  /** Inclinaison maximale, en degrés. */
  readonly cvTilt = input(8, { transform: (value: number | '') => (value === '' ? 8 : value) });

  onMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || reducedMotion()) return;
    const box = this.host.getBoundingClientRect();
    if (!box.width || !box.height) return;
    // Position du pointeur ramenée à [-0.5 ; 0.5] dans la carte.
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    const max = this.cvTilt();
    this.host.style.setProperty('--rx', `${(-y * 2 * max).toFixed(2)}deg`);
    this.host.style.setProperty('--ry', `${(x * 2 * max).toFixed(2)}deg`);
  }

  reset(): void {
    this.host.style.removeProperty('--rx');
    this.host.style.removeProperty('--ry');
  }
}

/** Vrai si le système demande de réduire les animations (faux si on ne peut pas le savoir). */
export function reducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
