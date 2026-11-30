import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { PerfilService } from '../../services/perfil.service';

@Component({
  selector: 'app-perfil-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil-page.component.html',
  styleUrl: './perfil-page.component.css',
})
export class PerfilPageComponent implements OnInit {
  private readonly perfilService = inject(PerfilService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly perfil = this.perfilService.perfil;
  readonly loading = this.perfilService.loading;
  readonly error = this.perfilService.error;
  readonly usuario = this.authService.user;

  // Regra provisória: 1 nível a cada 100 XP
  readonly nivel = computed(() => Math.floor((this.perfil()?.xpTotal ?? 0) / 100) + 1);

  readonly conquistas = computed(() => {
    const p = this.perfil();
    const trilhas = p?.trilhas ?? [];

    return [
      { titulo: 'Primeira lição', ok: (p?.licoesConcluidas ?? 0) >= 1 },
      { titulo: 'Sequência de 3 dias', ok: false },
      { titulo: 'Primeiro projeto', ok: false },
      { titulo: 'Trilha completa', ok: trilhas.length > 0 && trilhas.every((t) => t.percentual === 100) },
    ];
  });

  ngOnInit(): void {
    this.perfilService.carregarPerfil().subscribe();
  }

  voltarParaTrilha(): void {
    this.router.navigate(['/trilha']);
  }

  sair(): void {
    this.authService.logout();
  }
}