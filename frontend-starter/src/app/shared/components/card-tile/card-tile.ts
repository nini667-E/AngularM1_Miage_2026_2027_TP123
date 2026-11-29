import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DiscoveredCard } from '../../models/discover.model';
import { TiltDirective } from '../../directives/tilt';

/**
 * Tuile d'une carte trouvée ailleurs que dans son classeur (V2, étape 7) :
 * la photo au format carte, son nom, l'album et le collectionneur. Mène à
 * l'album. Utilisée par l'Accueil (dernières cartes) et la Recherche.
 * Étape 8 : pochette plastique et inclinaison qui suit la souris.
 */
@Component({
  selector: 'app-card-tile',
  imports: [RouterLink, TiltDirective],
  template: `
    @let c = card();
    <a class="tile" [routerLink]="['/albums', c.album.id]" [attr.aria-label]="c.name + ', dans ' + c.album.title + ', par ' + c.owner.name">
      <span class="photo" cvTilt>
        <img [src]="c.photo.thumb" [alt]="c.name" loading="lazy" />
      </span>
      <span class="name">{{ c.name }}</span>
      <span class="where">{{ c.album.title }} · par {{ c.owner.name }}</span>
    </a>
  `,
  styles: `
    :host { display: block; }
    .tile {
      display: grid;
      gap: 0.3rem;
      color: inherit;
      text-decoration: none;
    }
    .photo {
      position: relative;
      display: block;
      overflow: hidden;
      aspect-ratio: 63 / 88;
      border: 1px solid var(--cv-gold-line);
      border-radius: 10px;
      background: var(--cv-sunken);
      box-shadow: 0 4px 12px var(--cv-shadow);
      transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
      transition: transform 180ms ease, box-shadow 180ms ease;
    }
    /* Pochette plastique : reflet en biais. */
    .photo::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(125deg, rgb(255 255 255 / 0.18) 0%, rgb(255 255 255 / 0.04) 28%, transparent 40%);
      pointer-events: none;
    }
    .photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .tile:hover .photo,
    .tile:focus-visible .photo {
      transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-4px);
      box-shadow: 0 14px 28px var(--cv-shadow-strong);
    }
    .tile:focus-visible { outline: none; }
    .tile:focus-visible .photo { outline: 2px solid var(--cv-gold-solid); outline-offset: 2px; }
    .name { font: var(--mat-sys-title-small); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .where {
      color: var(--mat-sys-on-surface-variant);
      font: var(--mat-sys-body-small);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class CardTileComponent {
  readonly card = input.required<DiscoveredCard>();
}
