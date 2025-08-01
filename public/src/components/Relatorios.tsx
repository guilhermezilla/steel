import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, Calendar, TrendingUp, Package, Clock, Weight } from "lucide-react";

const Relatorios = () => {
  const [periodo, setPeriodo] = useState("hoje");
  const [tipoRelatorio, setTipoRelatorio] = useState("producao");

  // TODO: Integração MySQL - Buscar dados reais dos relatórios
  /*
  const fetchRelatorios = async () => {
    try {
      const response = await fetch(`/api/relatorios/${tipoRelatorio}?periodo=${periodo}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Erro ao buscar relatórios:', error);
    }
  };
  */

  // Dados de exemplo para gráficos
  const producaoDiaria = [
    { dia: 'Seg', pecas: 45, meta: 50 },
    { dia: 'Ter', pecas: 52, meta: 50 },
    { dia: 'Qua', pecas: 38, meta: 50 },
    { dia: 'Qui', pecas: 61, meta: 50 },
    { dia: 'Sex', pecas: 55, meta: 50 },
    { dia: 'Sab', pecas: 28, meta: 30 },
  ];

  const eficienciaMaquinas = [
    { name: 'FICEP-01', value: 92, color: '#0ea5e9' },
    { name: 'FICEP-02', value: 87, color: '#10b981' },
    { name: 'FICEP-03', value: 95, color: '#f59e0b' },
    { name: 'FICEP-04', value: 78, color: '#ef4444' },
  ];

  const operadoresProducao = [
    { operador: 'João Silva', pecas: 127, horas: 8, eficiencia: 94 },
    { operador: 'Maria Costa', pecas: 118, horas: 8, eficiencia: 89 },
    { operador: 'Pedro Santos', pecas: 134, horas: 8, eficiencia: 97 },
    { operador: 'Ana Oliveira', pecas: 98, horas: 6, eficiencia: 92 },
  ];

  const exportarRelatorio = () => {
    // TODO: Gerar e baixar relatório em PDF/Excel
    /*
    const url = `/api/relatorios/export?tipo=${tipoRelatorio}&periodo=${periodo}`;
    window.open(url, '_blank');
    */
    console.log(`Exportando relatório: ${tipoRelatorio} - ${periodo}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
          Relatórios e Análises
        </h1>
        <p className="text-muted-foreground">
          Análise de produtividade e eficiência operacional
        </p>
      </div>

      {/* Filtros */}
      <Card className="shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Filtros de Relatório
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="tipo">Tipo de Relatório</Label>
              <Select value={tipoRelatorio} onValueChange={setTipoRelatorio}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="producao">Produção</SelectItem>
                  <SelectItem value="eficiencia">Eficiência</SelectItem>
                  <SelectItem value="operadores">Operadores</SelectItem>
                  <SelectItem value="materiais">Materiais</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="periodo">Período</Label>
              <Select value={periodo} onValueChange={setPeriodo}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hoje">Hoje</SelectItem>
                  <SelectItem value="semana">Esta Semana</SelectItem>
                  <SelectItem value="mes">Este Mês</SelectItem>
                  <SelectItem value="trimestre">Trimestre</SelectItem>
                  <SelectItem value="personalizado">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button 
                onClick={exportarRelatorio}
                className="w-full bg-gradient-to-r from-primary to-primary-glow"
              >
                <Download className="h-4 w-4 mr-2" />
                Exportar Relatório
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPIs Principais */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-[var(--shadow-card)]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Produção Total</p>
                <p className="text-2xl font-bold text-primary">1,247</p>
                <p className="text-xs text-success">+12% vs. semana anterior</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Eficiência Média</p>
                <p className="text-2xl font-bold text-success">88.5%</p>
                <p className="text-xs text-success">+3% vs. semana anterior</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tempo Médio</p>
                <p className="text-2xl font-bold text-accent">24min</p>
                <p className="text-xs text-warning">-5% vs. semana anterior</p>
              </div>
              <Clock className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[var(--shadow-card)]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Material Processado</p>
                <p className="text-2xl font-bold text-primary">8.9t</p>
                <p className="text-xs text-success">+8% vs. semana anterior</p>
              </div>
              <Weight className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Produção Diária */}
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Produção vs Meta Diária</CardTitle>
            <CardDescription>Peças produzidas x meta estabelecida</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={producaoDiaria}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="dia" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Bar dataKey="pecas" fill="hsl(var(--primary))" name="Produzido" />
                <Bar dataKey="meta" fill="hsl(var(--accent))" name="Meta" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gráfico de Eficiência por Máquina */}
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Eficiência por Máquina</CardTitle>
            <CardDescription>Performance individual das máquinas FICEP</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={eficienciaMaquinas}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {eficienciaMaquinas.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Operadores */}
      <Card className="shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle>Performance dos Operadores</CardTitle>
          <CardDescription>Produtividade individual por operador</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Operador</TableHead>
                <TableHead>Peças Produzidas</TableHead>
                <TableHead>Horas Trabalhadas</TableHead>
                <TableHead>Peças/Hora</TableHead>
                <TableHead>Eficiência</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {operadoresProducao.map((op, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{op.operador}</TableCell>
                  <TableCell>{op.pecas}</TableCell>
                  <TableCell>{op.horas}h</TableCell>
                  <TableCell>{(op.pecas / op.horas).toFixed(1)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{op.eficiencia}%</span>
                      <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full"
                          style={{ width: `${op.eficiencia}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={op.eficiencia > 90 ? "default" : op.eficiencia > 80 ? "secondary" : "destructive"}>
                      {op.eficiencia > 90 ? "Excelente" : op.eficiencia > 80 ? "Bom" : "Atenção"}
                    </Badge>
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

export default Relatorios;