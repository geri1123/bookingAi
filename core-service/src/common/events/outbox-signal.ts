// Njofton outbox relay-n qe u shkrua nje event i ri, qe ta dergoje menjehere
// ne vend qe te prese pyetjen e radhes ne databaze.
// Punon brenda te njejtit proces (core-service), pa DI dhe pa databaze.

type Listener = () => void;

class OutboxSignal {
  private readonly listeners = new Set<Listener>();

  notify(): void {
    for (const listener of this.listeners) listener();
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

export const outboxSignal = new OutboxSignal();