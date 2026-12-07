import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Card } from './components/Card';
import { Button } from './components/Button';
import { Badge } from './components/Badge';
import { Input } from './components/Input';
import { Alert } from './components/Alert';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header titulo="Biblioteca UI com React & Tailwind CSS" />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 space-y-8">
        {/* Seção de Alertas (Desafio) */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-800">Alertas Dinâmicos</h2>
          <Alert
            type="success"
            title="Operação concluída"
            message="Os componentes foram estilizados com sucesso."
          />
          <Alert
            type="warning"
            title="Atenção"
            message="Verifique se o tailwind.config.js aponta para a pasta src."
          />
          <Alert
            type="error"
            title="Falha na validação"
            message="Não foi possível processar os dados enviados."
          />
        </section>

        {/* Seção de Cards Refatorados + Badges + Buttons */}
        <section className="grid md:grid-cols-2 gap-6">
          <Card
            categoria="Componentização"
            badgeVariant="info"
            titulo="Variações via Props"
            descricao="Componentes flexíveis que alteram sua aparência visual conforme as propriedades recebidas."
          >
            <div className="flex flex-wrap gap-2">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="danger">Danger</Button>
            </div>
          </Card>

          <Card
            categoria="Formulários"
            badgeVariant="success"
            titulo="Inputs Reutilizáveis"
            descricao="Campos padronizados com estados de foco e mensagens de erro integradas."
          >
            <div className="space-y-3">
              <Input id="nome" label="Nome completo" placeholder="Digite seu nome..." />
              <div className="flex gap-2">
                <Badge variant="default">Default</Badge>
                <Badge variant="warning">Pendente</Badge>
                <Badge variant="success">Ativo</Badge>
              </div>
            </div>
          </Card>
        </section>
      </main>

      <Footer texto="Biblioteca UI • React + Tailwind CSS • 2026" />
    </div>
  );
}

export default App;