import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  Users, 
  Package, 
  TrendingUp, 
  Clock,
  Settings,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

interface DashboardProps {
  user: { name: string; role: 'admin' | 'operator' };
}

const Dashboard = ({ user }: DashboardProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [productionData, setProductionData] = useState({
    maquinasAtivas: 3,
    operadoresAtivos: 5,
    pecasProducidas: 127,
    metaDiaria: 200,
    eficiencia: 85
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    
    // TODO: Integração MySQL - Buscar dados em tempo real
    /*
    const fetchRealTimeData = async () => {
      try {
        const response = await fetch('/api/dashboard/realtime');
        const data = await response.json();
        setProductionData(data);
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      }
    };
    
    const dataTimer = setInterval(fetchRealTimeData, 5000);
    fetchRealTimeData();
    
    return () => {
      clearInterval(timer);
      clearInterval(dataTimer);
    };
    */
    
    return () => clearInterval(timer);
  }, []);

  const progressPercentage = (productionData.pecasProducidas / productionData.metaDiaria) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            Dashboard SCADA
          </h1>
          <p className="text-muted-foreground">
            Bem-vindo, {user.name} • {currentTime.toLocaleString('pt-BR')}
          </p>
        </div>
        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="px-3 py-1">
          {user.role === 'admin' ? 'Administrador' : 'Operador'}
        </Badge>
      </div>

      {/* Métricas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-card to-muted border-primary/20 shadow-[var(--shadow-card)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Máquinas Ativas</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{productionData.maquinasAtivas}</div>
            <p className="text-xs text-muted-foreground">
              FICEP operando normalmente
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-accent/20 shadow-[var(--shadow-card)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Operadores Ativos</CardTitle>
            <Users className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{productionData.operadoresAtivos}</div>
            <p className="text-xs text-muted-foreground">
              Turno atual
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-success/20 shadow-[var(--shadow-card)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Peças Produzidas</CardTitle>
            <Package className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{productionData.pecasProducidas}</div>
            <p className="text-xs text-muted-foreground">
              Hoje ({progressPercentage.toFixed(1)}% da meta)
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-primary/20 shadow-[var(--shadow-card)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eficiência</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{productionData.eficiencia}%</div>
            <p className="text-xs text-muted-foreground">
              Média do turno
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progresso da Produção */}
      <Card className="shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Progresso da Produção Diária
          </CardTitle>
          <CardDescription>
            Meta: {productionData.metaDiaria} peças
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Produzido: {productionData.pecasProducidas} peças</span>
              <span>Restante: {productionData.metaDiaria - productionData.pecasProducidas} peças</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>{productionData.metaDiaria}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status das Máquinas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Status das Máquinas FICEP</CardTitle>
            <CardDescription>Monitoramento em tempo real</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { id: 'FICEP-01', status: 'operando', operador: 'João Silva', progresso: 75 },
                { id: 'FICEP-02', status: 'operando', operador: 'Maria Costa', progresso: 60 },
                { id: 'FICEP-03', status: 'operando', operador: 'Pedro Santos', progresso: 90 },
                { id: 'FICEP-04', status: 'manutencao', operador: '-', progresso: 0 }
              ].map((maquina) => (
                <div key={maquina.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    {maquina.status === 'operando' ? (
                      <CheckCircle className="h-5 w-5 text-success" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-warning" />
                    )}
                    <div>
                      <p className="font-medium">{maquina.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {maquina.operador !== '-' ? `Op: ${maquina.operador}` : 'Em manutenção'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={maquina.status === 'operando' ? 'default' : 'secondary'}>
                      {maquina.status === 'operando' ? 'Operando' : 'Manutenção'}
                    </Badge>
                    {maquina.progresso > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {maquina.progresso}% concluído
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Últimos Cortes Finalizados</CardTitle>
            <CardDescription>Atividade recente do sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { lista: 'L-2024-001', material: 'L 50x50x5', peso: '125kg', operador: 'João Silva', tempo: '14:35' },
                { lista: 'L-2024-002', material: 'L 75x75x8', peso: '89kg', operador: 'Maria Costa', tempo: '14:22' },
                { lista: 'L-2024-003', material: 'L 60x60x6', peso: '156kg', operador: 'Pedro Santos', tempo: '14:15' },
                { lista: 'L-2024-004', material: 'L 40x40x4', peso: '67kg', operador: 'João Silva', tempo: '14:08' }
              ].map((corte, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium">{corte.lista}</p>
                    <p className="text-sm text-muted-foreground">{corte.material} • {corte.peso}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{corte.operador}</p>
                    <p className="text-xs text-muted-foreground">{corte.tempo}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;