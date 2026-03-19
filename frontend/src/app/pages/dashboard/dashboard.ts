import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { ManutencaoService } from '../../services/manutencao.service';
import { Chart } from 'chart.js/auto';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  data: any;
  loading: boolean = true;

  constructor(
  private service: DashboardService,
  private manutencaoService: ManutencaoService,
  private cdr: ChangeDetectorRef,
  private auth: AuthService,
  private router: Router
) {}

  menuFechado = true;

  toggleMenu() {
    this.menuFechado = !this.menuFechado;
  }

  modalAberto = false;

  abrirModal() {
  this.modalAberto = true;

  this.editandoId = null;

  this.form = {
    veiculoId: null,
    dataInicio: '',
    dataFinalizacao: '',
    tipoServico: '',
    custoEstimado: 0,
    status: 'PENDENTE'
  };
}
abrirModalNovo() {
  this.editandoId = null;

  this.form = {
    veiculoId: null,
    dataInicio: '',
    dataFinalizacao: '',
    tipoServico: '',
    custoEstimado: 0,
    status: 'PENDENTE'
  };

  this.modalAberto = true;
}
  fecharModal() {
  this.modalAberto = false;
  this.editandoId = null;
}

  form: any = {
    veiculoId: null,
    dataInicio: '',
    dataFinalizacao: '',
    tipoServico: '',
    custoEstimado: 0,
    status: 'PENDENTE'
  };

  filtro = '';
  paginaAtual = 1;
  itensPorPagina = 5;
  editandoId: number | null = null;
  veiculos: any[] = [];
  buscaVeiculo = '';

  veiculosFiltrados() {
    return this.veiculos.filter(v =>
      v.modelo.toLowerCase().includes(this.buscaVeiculo.toLowerCase())
    );
  }
  filtrarManutencoes() {
    if (!this.data?.manutencoes) return [];

    return this.data.manutencoes.filter((m: any) => {
      const texto = this.filtro.toLowerCase();

      return (
        m.tipoServico?.toLowerCase().includes(texto) ||
        m.status?.toLowerCase().includes(texto) ||
        m.veiculo?.modelo?.toLowerCase().includes(texto) ||
        m.dataInicio?.includes(texto)
      );
    });
  }

get paginas(): number[] {
  const total = this.totalPaginas;
  const atual = this.paginaAtual;

  const range = [];

  let inicio = Math.max(1, atual - 2);
  let fim = Math.min(total, atual + 2);

  for (let i = inicio; i <= fim; i++) {
    range.push(i);
  }

  return range;
}

irParaPagina(p: number) {
  this.paginaAtual = p;
}

  get manutencoesPaginadas() {
    const lista = this.filtrarManutencoes();

    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    const fim = inicio + this.itensPorPagina;

    return lista.slice(inicio, fim);
  }

  get totalPaginas() {
    return Math.ceil(this.filtrarManutencoes().length / this.itensPorPagina);
  }

  proximaPagina() {
    if (this.paginaAtual < this.totalPaginas) {
      this.paginaAtual++;
    }
  }

  paginaAnterior() {
    if (this.paginaAtual > 1) {
      this.paginaAtual--;
    }
  }

  onFiltroChange() {
  this.paginaAtual = 1;
}
    salvar() {

  if (!this.form.veiculoId || !this.form.tipoServico || !this.form.status || !this.form.dataInicio || !this.form.custoEstimado) {
    alert('Preencha todos os campos obrigatórios');
    return;
  }

  const hoje = new Date().toISOString().split('T')[0];
  if (this.form.dataInicio < hoje) {
    alert('Não pode cadastrar data anterior a hoje');
    return;
  }

  if (this.form.dataFinalizacao && this.form.dataFinalizacao < this.form.dataInicio) {
      alert('A data de finalização não pode ser menor que a data de início');
      return;
    }

  const payload = {
    ...this.form,
    custoEstimado: this.converterValor(this.form.custoEstimado),
    veiculo: { id: this.form.veiculoId }
  };
  if (this.editandoId) {
    this.manutencaoService.atualizar(this.editandoId, payload).subscribe(() => {
      alert('✅ Atualizado com sucesso!');
      this.fecharModal();
      this.carregarDados();
      this.editandoId = null;
    });
  } 
  else {
    this.manutencaoService.salvar(payload).subscribe(() => {
      alert('✅ Salvo com sucesso!');
      this.fecharModal();
      this.carregarDados();
    });
  }
}

editar(m: any) {
  this.editandoId = m.id;

  this.form = {
    veiculoId: m.veiculo.id,
    dataInicio: m.dataInicio,
    dataFinalizacao: m.dataFinalizacao,
    tipoServico: m.tipoServico,
    custoEstimado: m.custoEstimado,
    status: m.status
  };

  this.modalAberto = true;
}

converterValor(valor: any): number {
  if (typeof valor === 'string') {
    return parseFloat(
      valor.replace(/\./g, '').replace(',', '.')
    );
  }
  return valor;
}

excluir(id: number) {
  if(confirm('Deseja excluir?')) {
    this.manutencaoService.deletar(id).subscribe(() => {
      alert('🗑️ Excluído com sucesso!');
      this.carregarDados();
    });
  }
}

logout() {
  this.auth.logout();
  this.router.navigate(['/']);
}

  ngOnInit() {

  if (!this.auth.isLogado()) {
    this.router.navigate(['/']);
    return;
  }

  this.carregarDados();

  this.manutencaoService.listarVeiculos().subscribe(res => {
    this.veiculos = res;
  });
}

  carregarDados() {
    this.loading = true;
    this.service.getDashboard().subscribe({
      next: (res) => {
        this.data = res;
        this.loading = false;

        this.cdr.detectChanges(); 

        if (res.ranking && res.ranking.length > 0) {

          this.tentarCriarGrafico(res.ranking);
        }
      },
      error: (err) => {
        console.error("Erro ao carregar dashboard", err);
        this.loading = false;
      }
    });
  }

  private tentarCriarGrafico(ranking: any[]) {

    requestAnimationFrame(() => {
      const canvas = document.getElementById('grafico') as HTMLCanvasElement;
      if (canvas) {
        this.criarGrafico(canvas, ranking);
      } else {

        setTimeout(() => this.tentarCriarGrafico(ranking), 50);
      }
    });
  }

  criarGrafico(canvas: HTMLCanvasElement, ranking: any[]) {
    const chartExistente = Chart.getChart(canvas);
    if (chartExistente) {
      chartExistente.destroy();
    }

    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ranking.map(r => r[0]),
        datasets: [{
          label: 'KM Total Acumulada',
          data: ranking.map(r => r[1]),
          backgroundColor: '#4e73df',
          borderRadius: 5
        }]
      },
      options: { 
        responsive: true,
        maintainAspectRatio: false 
      }
    });
  }
}