import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Play, Square, Clock, Package, Weight, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CorteItem {
  id: number;
  numeroLista: string;
  material: string;
  quantidade: number;
  peso: number;
  status: 'pendente' | 'em_andamento' | 'finalizado';
  operador?: string;
  inicioCorte?: Date;
  fimCorte?: Date;
  maquina: string;
}

interface ListaCorteProps {
  user: { name: string; role: 'admin' | 'operator' };
}

const ListaCorte = ({ user }: ListaCorteProps) => {
  const { toast } = useToast();
  const [cortes, setCortes] = useState<CorteItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: Integração MySQL - Buscar lista de cortes
    /*
    const fetchCortes = async () => {
      try {
        const response = await fetch('/api/cortes/lista');
        const data = await response.json();
        setCortes(data);
      } catch (error) {
        console.error('Erro ao buscar cortes:', error);
      }
    };
    
    fetchCortes();
    */

    // Dados de exemplo para desenvolvimento
    setCortes([
      {
        id: 1,
        numeroLista: 'L-2024-001',
        material: 'L 50x50x5',
        quantidade: 12,
        peso: 125.5,
        status: 'pendente',
        maquina: 'FICEP-01'
      },
      {
        id: 2,
        numeroLista: 'L-2024-002',
        material: 'L 75x75x8',
        quantidade: 8,
        peso: 89.2,
        status: 'em_andamento',
        operador: 'João Silva',
        inicioCorte: new Date(),
        maquina: 'FICEP-02'
      },
      {
        id: 3,
        numeroLista: 'L-2024-003',
        material: 'L 60x60x6',
        quantidade: 15,
        peso: 156.8,
        status: 'finalizado',
        operador: 'Maria Costa',
        inicioCorte: new Date(Date.now() - 3600000),
        fimCorte: new Date(Date.now() - 600000),
        maquina: 'FICEP-03'
      },
      {
        id: 4,
        numeroLista: 'L-2024-004',
        material: 'L 40x40x4',
        quantidade: 20,
        peso: 67.3,
        status: 'pendente',
        maquina: 'FICEP-01'
      }
    ]);
  }, []);

  const iniciarCorte = async (corteId: number) => {
    setLoading(true);
    try {
      // TODO: Integração MySQL - Iniciar corte
      /*
      const response = await fetch(`/api/cortes/${corteId}/iniciar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operador: user.name })
      });
      
      if (!response.ok) throw new Error('Erro ao iniciar corte');
      */

      // Simulação para desenvolvimento
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCortes(prev => prev.map(corte => 
        corte.id === corteId 
          ? { ...corte, status: 'em_andamento', operador: user.name, inicioCorte: new Date() }
          : corte
      ));

      toast({
        title: "Corte Iniciado",
        description: "O processo de corte foi iniciado com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao iniciar o corte. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const finalizarCorte = async (corteId: number) => {
    setLoading(true);
    try {
      // TODO: Integração MySQL - Finalizar corte
      /*
      const response = await fetch(`/api/cortes/${corteId}/finalizar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) throw new Error('Erro ao finalizar corte');
      */

      // Simulação para desenvolvimento
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCortes(prev => prev.map(corte => 
        corte.id === corteId 
          ? { ...corte, status: 'finalizado', fimCorte: new Date() }
          : corte
      ));

      toast({
        title: "Corte Finalizado",
        description: "O processo de corte foi finalizado com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao finalizar o corte. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pendente':
        return <Badge variant="secondary">Pendente</Badge>;
      case 'em_andamento':
        return <Badge variant="default" className="bg-accent">Em Andamento</Badge>;
      case 'finalizado':
        return <Badge variant="default" className="bg-success">Finalizado</Badge>;
      default:
        return <Badge variant="secondary">-</Badge>;
    }
  };

  const cortesOperador = user.role === 'operator' 
    ? cortes.filter(corte => corte.operador === user.name || corte.status === 'pendente')
    : cortes;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
          Lista de Cortes
        </h1>
        <p className="text-muted-foreground">
          Gerenciamento e controle de processos de corte
        </p>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-[var(--shadow-card)]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-warning" />
              <div>
                <p className="text-sm text-muted-foreground">Pendentes</p>
                <p className="text-xl font-bold">{cortesOperador.filter(c => c.status === 'pendente').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Play className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Em Andamento</p>
                <p className="text-xl font-bold">{cortesOperador.filter(c => c.status === 'em_andamento').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Package className="h-5 w-5 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">Finalizados</p>
                <p className="text-xl font-bold">{cortesOperador.filter(c => c.status === 'finalizado').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Weight className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Peso Total</p>
                <p className="text-xl font-bold">
                  {cortesOperador.reduce((total, corte) => total + corte.peso, 0).toFixed(1)}kg
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Cortes */}
      <Card className="shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle>Cortes Programados</CardTitle>
          <CardDescription>
            {user.role === 'operator' ? 'Seus cortes e cortes disponíveis' : 'Todos os cortes do sistema'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nº Lista</TableHead>
                <TableHead>Material</TableHead>
                <TableHead>Qtd</TableHead>
                <TableHead>Peso (kg)</TableHead>
                <TableHead>Máquina</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Operador</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cortesOperador.map((corte) => (
                <TableRow key={corte.id}>
                  <TableCell className="font-medium">{corte.numeroLista}</TableCell>
                  <TableCell>{corte.material}</TableCell>
                  <TableCell>{corte.quantidade}</TableCell>
                  <TableCell>{corte.peso}</TableCell>
                  <TableCell>{corte.maquina}</TableCell>
                  <TableCell>{getStatusBadge(corte.status)}</TableCell>
                  <TableCell>
                    {corte.operador ? (
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {corte.operador}
                      </div>
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  <TableCell>
                    {corte.status === 'pendente' && (
                      <Button
                        size="sm"
                        onClick={() => iniciarCorte(corte.id)}
                        disabled={loading}
                        className="bg-gradient-to-r from-primary to-primary-glow"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Iniciar
                      </Button>
                    )}
                    {corte.status === 'em_andamento' && corte.operador === user.name && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => finalizarCorte(corte.id)}
                        disabled={loading}
                        className="border-success text-success hover:bg-success hover:text-success-foreground"
                      >
                        <Square className="h-4 w-4 mr-2" />
                        Finalizar
                      </Button>
                    )}
                    {corte.status === 'finalizado' && (
                      <Badge variant="outline" className="border-success text-success">
                        Concluído
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ListaCorte;