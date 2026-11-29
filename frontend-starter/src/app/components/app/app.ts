import { Component, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { filter } from 'rxjs';
import { AvatarComponent } from '../../shared/components/avatar/avatar';
import { AuthService } from '../../shared/services/auth.service';
import { FriendService } from '../../shared/services/friend.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
    MatBadgeModule,
    AvatarComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly friendService = inject(FriendService);

  /** Invitations d'amis reçues en attente : badge sur « Amis » (étape 4). */
  protected readonly pending = this.friendService.receivedCount;

  // Liens de la navigation principale : barre du haut (écran large) et,
  // complétés par « Profil », barre du bas (mobile, étape 8).
  protected readonly links = [
    { path: '/', label: 'Accueil', icon: 'home', exact: true },
    // exact : sur l'album d'un autre, « Mes albums » n'est pas surligné (étape 8).
    { path: '/albums', label: 'Mes albums', icon: 'collections_bookmark', exact: true },
    { path: '/search', label: 'Recherche', icon: 'search', exact: false },
    { path: '/friends', label: 'Amis', icon: 'group', exact: false },
  ];

  /** Barre du bas (mobile) : les liens principaux, plus ma page de collectionneur. */
  protected readonly tabs = computed(() => [
    ...this.links.map((link) => (link.path === '/albums' ? { ...link, label: 'Albums' } : link)),
    { path: `/users/${this.auth.currentUser()?.id ?? ''}`, label: 'Profil', icon: 'person', exact: true },
  ]);

  constructor() {
    if (this.auth.token()) {
      // currentUser part de null à chaque démarrage de l'app (pas persisté,
      // contrairement au token) : on le recharge explicitement pour que le
      // header affiche qui est connecté dès l'ouverture, y compris après F5.
      this.auth.profile().subscribe({ error: () => {} });
    }

    // Badge des invitations : rechargé à chaque changement de page (dont la
    // première, et celle qui suit la connexion), sans requête en arrière-plan.
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.friendService.refreshCount());
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
