import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TiltDirective } from './tilt';

@Component({
  imports: [TiltDirective],
  template: `<div class="plain" cvTilt></div><div class="strong" [cvTilt]="12"></div>`,
})
class HostComponent {}

// Inclinaison qui suit la souris (V2, étape 8).
describe('TiltDirective [cvTilt]', () => {
  let plain: HTMLElement;
  let strong: HTMLElement;

  beforeEach(() => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    plain = fixture.nativeElement.querySelector('.plain');
    strong = fixture.nativeElement.querySelector('.strong');
    // jsdom ne calcule pas de mise en page : boîte de 100 × 200 posée en (0, 0).
    for (const el of [plain, strong]) {
      vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 100, height: 200 } as DOMRect);
    }
  });

  afterEach(() => vi.restoreAllMocks());

  /** Événement pointeur (jsdom n'a pas toujours PointerEvent : on complète un MouseEvent). */
  function move(el: HTMLElement, x: number, y: number, pointerType = 'mouse') {
    const event = new MouseEvent('pointermove', { clientX: x, clientY: y, bubbles: true });
    Object.defineProperty(event, 'pointerType', { value: pointerType });
    el.dispatchEvent(event);
  }
  const rx = (el: HTMLElement) => el.style.getPropertyValue('--rx');
  const ry = (el: HTMLElement) => el.style.getPropertyValue('--ry');

  it('souris en haut à droite : la carte bascule vers elle (8° au plus par défaut)', () => {
    move(plain, 100, 0);
    expect(rx(plain)).toBe('8.00deg');
    expect(ry(plain)).toBe('8.00deg');

    move(plain, 25, 150);
    expect(rx(plain)).toBe('-4.00deg');
    expect(ry(plain)).toBe('-4.00deg');
  });

  it('inclinaison maximale réglable : [cvTilt]="12"', () => {
    move(strong, 0, 200);
    expect(rx(strong)).toBe('-12.00deg');
    expect(ry(strong)).toBe('-12.00deg');
  });

  it('la souris quitte la carte : elle se remet à plat', () => {
    move(plain, 100, 0);
    plain.dispatchEvent(new MouseEvent('pointerleave'));
    expect(rx(plain)).toBe('');
    expect(ry(plain)).toBe('');
  });

  it('rien au tactile ni au stylet', () => {
    move(plain, 100, 0, 'touch');
    move(plain, 100, 0, 'pen');
    expect(rx(plain)).toBe('');
  });

  it('rien si le système demande de réduire les animations', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce') }));
    try {
      move(plain, 100, 0);
      expect(rx(plain)).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
