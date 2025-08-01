import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ExcelData {
  numeroLista: string;
  material: string;
  quantidade: number;
  peso: number;
  maquina: string;
}

const UploadExcel = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [previewData, setPreviewData] = useState<ExcelData[]>([]);
  const [uploadResult, setUploadResult] = useState<{
    success: number;
    errors: string[];
  } | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
          selectedFile.type === 'application/vnd.ms-excel' ||
          selectedFile.name.endsWith('.xlsx') || 
          selectedFile.name.endsWith('.xls')) {
        setFile(selectedFile);
        setUploadResult(null);
        processExcelFile(selectedFile);
      } else {
        toast({
          title: "Arquivo Inválido",
          description: "Por favor, selecione um arquivo Excel (.xlsx ou .xls)",
          variant: "destructive",
        });
      }
    }
  };

  const processExcelFile = async (file: File) => {
    // TODO: Integração com biblioteca de leitura de Excel (xlsx, sheet.js, etc)
    /*
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/excel/preview', {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) throw new Error('Erro ao processar arquivo');
      
      const data = await response.json();
      setPreviewData(data);
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao processar arquivo Excel",
        variant: "destructive",
      });
    }
    */

    // Simulação de dados para desenvolvimento
    const mockData: ExcelData[] = [
      { numeroLista: 'L-2024-005', material: 'L 80x80x10', quantidade: 10, peso: 180.5, maquina: 'FICEP-01' },
      { numeroLista: 'L-2024-006', material: 'L 65x65x7', quantidade: 15, peso: 142.3, maquina: 'FICEP-02' },
      { numeroLista: 'L-2024-007', material: 'L 45x45x5', quantidade: 25, peso: 98.7, maquina: 'FICEP-03' },
      { numeroLista: 'L-2024-008', material: 'L 100x100x12', quantidade: 8, peso: 215.9, maquina: 'FICEP-01' }
    ];
    
    setTimeout(() => {
      setPreviewData(mockData);
    }, 1000);
  };

  const uploadToDatabase = async () => {
    if (!file || previewData.length === 0) return;

    setUploading(true);
    setProgress(0);

    try {
      // TODO: Integração MySQL - Upload dos dados
      /*
      const response = await fetch('/api/excel/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: previewData })
      });
      
      if (!response.ok) throw new Error('Erro ao salvar dados');
      
      const result = await response.json();
      setUploadResult(result);
      */

      // Simulação de upload com progresso
      for (let i = 0; i <= 100; i += 10) {
        setProgress(i);
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      // Resultado simulado
      setUploadResult({
        success: previewData.length,
        errors: []
      });

      toast({
        title: "Upload Concluído",
        description: `${previewData.length} registros importados com sucesso!`,
      });

      // Limpar dados após sucesso
      setFile(null);
      setPreviewData([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

    } catch (error) {
      toast({
        title: "Erro no Upload",
        description: "Erro ao salvar dados no banco. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const downloadTemplate = () => {
    // TODO: Gerar template Excel real
    /*
    window.open('/api/excel/template', '_blank');
    */
    
    // Simulação - download seria feito via endpoint
    toast({
      title: "Template",
      description: "Em um sistema real, o template seria baixado automaticamente.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
          Upload de Dados Excel
        </h1>
        <p className="text-muted-foreground">
          Importe listas de corte diretamente de planilhas Excel
        </p>
      </div>

      {/* Template Download */}
      <Card className="shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Template Excel
          </CardTitle>
          <CardDescription>
            Baixe o modelo padrão para garantir a formatação correta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={downloadTemplate} variant="outline">
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Baixar Template
          </Button>
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="text-sm font-medium mb-2">Colunas obrigatórias:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Número Lista:</strong> Identificador único (ex: L-2024-001)</li>
              <li>• <strong>Material:</strong> Especificação da cantoneira (ex: L 50x50x5)</li>
              <li>• <strong>Quantidade:</strong> Número de peças a cortar</li>
              <li>• <strong>Peso:</strong> Peso total em kg</li>
              <li>• <strong>Máquina:</strong> FICEP designada (FICEP-01, FICEP-02, etc.)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Upload File */}
      <Card className="shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Importar Arquivo
          </CardTitle>
          <CardDescription>
            Selecione o arquivo Excel com os dados de corte
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="excel-file">Arquivo Excel</Label>
            <Input
              id="excel-file"
              type="file"
              ref={fileInputRef}
              accept=".xlsx,.xls"
              onChange={handleFileSelect}
              className="mt-2"
            />
          </div>

          {file && (
            <Alert>
              <FileSpreadsheet className="h-4 w-4" />
              <AlertDescription>
                Arquivo selecionado: <strong>{file.name}</strong> ({(file.size / 1024).toFixed(1)} KB)
              </AlertDescription>
            </Alert>
          )}

          {uploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Salvando no banco de dados...</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preview Data */}
      {previewData.length > 0 && (
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Pré-visualização dos Dados</CardTitle>
            <CardDescription>
              Verifique os dados antes de salvar no banco ({previewData.length} registros)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nº Lista</TableHead>
                    <TableHead>Material</TableHead>
                    <TableHead>Quantidade</TableHead>
                    <TableHead>Peso (kg)</TableHead>
                    <TableHead>Máquina</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {previewData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{row.numeroLista}</TableCell>
                      <TableCell>{row.material}</TableCell>
                      <TableCell>{row.quantidade}</TableCell>
                      <TableCell>{row.peso}</TableCell>
                      <TableCell>{row.maquina}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="flex justify-end mt-4">
              <Button 
                onClick={uploadToDatabase}
                disabled={uploading}
                className="bg-gradient-to-r from-primary to-primary-glow"
              >
                {uploading ? (
                  "Salvando..."
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Salvar no Banco de Dados
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Result */}
      {uploadResult && (
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              Resultado do Upload
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-success">
                ✅ {uploadResult.success} registros importados com sucesso
              </p>
              
              {uploadResult.errors.length > 0 && (
                <div>
                  <p className="text-destructive font-medium">Erros encontrados:</p>
                  <ul className="text-sm text-destructive space-y-1 mt-2">
                    {uploadResult.errors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default UploadExcel;