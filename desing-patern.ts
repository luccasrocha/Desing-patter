interface PaymentStrategy {
  pay(amount: number): string;
}

class CreditCardPayment implements PaymentStrategy {
  constructor(private cardNumber: string) {}

  pay(amount: number): string {
    const final4 = this.cardNumber.slice(-4);
    return `Pagamento de R$${amount.toFixed(2)} realizado com cartão de crédito terminado em ${final4}.`;
  }
}

class PixPayment implements PaymentStrategy {
  constructor(private pixKey: string) {}

  pay(amount: number): string {
    return `Pagamento de R$${amount.toFixed(2)} realizado via Pix para a chave ${this.pixKey}.`;
  }
}

class BoletoPayment implements PaymentStrategy {
  pay(amount: number): string {
    const vencimento = new Date();
    vencimento.setDate(vencimento.getDate() + 3);
    const data = vencimento.toLocaleDateString("pt-BR");
    return `Boleto no valor de R$${amount.toFixed(2)} gerado, com vencimento em ${data}.`;
  }
}

class Checkout {
  private strategy: PaymentStrategy;

  constructor(strategy: PaymentStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }

  finalizarCompra(amount: number): void {
    console.log(this.strategy.pay(amount));
  }
}

const checkout = new Checkout(new CreditCardPayment("4111111111111234"));
checkout.finalizarCompra(250.9);

checkout.setStrategy(new PixPayment("email@exemplo.com"));
checkout.finalizarCompra(120.5);

checkout.setStrategy(new BoletoPayment());
checkout.finalizarCompra(89.9);
