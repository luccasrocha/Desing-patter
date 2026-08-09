# Sistema de Pagamentos com Strategy Pattern

Implementação em TypeScript do padrão de projeto **Strategy** aplicado a um fluxo de checkout com múltiplas formas de pagamento: cartão de crédito, Pix e boleto.

## Sobre o arquivo

O arquivo `desing-patern.ts` contém um exemplo funcional do Strategy Pattern, um dos padrões comportamentais do catálogo GoF (Gang of Four). A ideia central do padrão é separar um algoritmo (neste caso, a forma de processar um pagamento) da classe que o utiliza, permitindo trocar esse algoritmo em tempo de execução sem alterar o código do cliente.

No exemplo, a classe `Checkout` não sabe, e não precisa saber, como cada tipo de pagamento é processado. Ela apenas delega essa responsabilidade para um objeto que implementa a interface `PaymentStrategy`.

## Estrutura do código

### Interface `PaymentStrategy`

Define o contrato que toda estratégia de pagamento deve seguir:

```typescript
interface PaymentStrategy {
  pay(amount: number): string;
}
```

Qualquer classe que implemente essa interface pode ser usada pelo `Checkout`, desde que forneça o método `pay`.

### Estratégias concretas

**`CreditCardPayment`**
Recebe o número do cartão no construtor e, ao processar o pagamento, retorna uma mensagem confirmando a transação com os últimos quatro dígitos do cartão exibidos por segurança.

**`PixPayment`**
Recebe a chave Pix no construtor e retorna uma mensagem confirmando o pagamento feito para essa chave.

**`BoletoPayment`**
Gera um boleto com vencimento três dias após a data de emissão, calculado a partir da data atual e formatado no padrão brasileiro (dd/mm/aaaa).

Cada uma dessas classes implementa `PaymentStrategy` de forma independente, encapsulando sua própria lógica de negócio sem interferir nas demais.

### Classe `Checkout`

Funciona como o contexto do padrão Strategy. Ela mantém uma referência à estratégia de pagamento atual e expõe dois comportamentos principais:

- `setStrategy`, que permite trocar a estratégia usada a qualquer momento;
- `finalizarCompra`, que delega o processamento do valor informado à estratégia ativa e exibe o resultado no console.

### Fluxo de execução

O trecho final do arquivo demonstra o uso prático do padrão: um mesmo objeto `Checkout` processa três pagamentos diferentes, trocando a estratégia entre cada chamada.

```typescript
const checkout = new Checkout(new CreditCardPayment("4111111111111234"));
checkout.finalizarCompra(250.9);

checkout.setStrategy(new PixPayment("email@exemplo.com"));
checkout.finalizarCompra(120.5);

checkout.setStrategy(new BoletoPayment());
checkout.finalizarCompra(89.9);
```

Cada chamada a `finalizarCompra` usa a estratégia configurada no momento, sem que a classe `Checkout` precise conhecer detalhes internos de cartão de crédito, Pix ou boleto.

## Por que usar Strategy aqui

Sem esse padrão, a lógica de pagamento provavelmente estaria concentrada em condicionais dentro da própria classe `Checkout`, algo como uma sequência de `if` ou `switch` verificando o tipo de pagamento escolhido. Isso cria um código difícil de manter: toda vez que surge uma nova forma de pagamento, é preciso alterar a classe principal, correndo o risco de introduzir erros em lógicas já existentes e testadas.

Com o Strategy, adicionar uma nova forma de pagamento significa apenas criar uma nova classe que implemente `PaymentStrategy`. A classe `Checkout` permanece intacta, e o restante do sistema não sofre impacto. Esse é o princípio Aberto/Fechado (Open/Closed), um dos pilares do SOLID: o sistema fica aberto para extensão, mas fechado para modificação.

## Requisitos técnicos

- TypeScript (versão 4.x ou superior recomendada)
- Node.js para execução via `ts-node` ou após compilação com `tsc`

## Como executar

```bash
npx ts-node desing-patern.ts
```

Ou, compilando antes:

```bash
tsc desing-patern.ts
node desing-patern.js
```

## Possíveis extensões

Algumas formas naturais de evoluir esse exemplo incluem:

- adicionar validação de dados de entrada, como verificar se o número do cartão tem formato válido antes de processar o pagamento;
- criar uma `PaymentStrategyFactory` para instanciar a estratégia correta a partir de um identificador (por exemplo, uma string vinda de um formulário);
- integrar cada estratégia com um gateway de pagamento real, mantendo a mesma interface;
- registrar logs de transação em vez de apenas exibir mensagens no console.

## Créditos

Material desenvolvido para o Curso Técnico em Computação Gráfica (TCG-1B), UNIPAM – Centro Universitário de Patos de Minas, como parte dos estudos sobre padrões de projeto orientados a objetos.
