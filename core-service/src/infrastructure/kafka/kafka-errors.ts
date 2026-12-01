// Dallon "Kafka eshte poshte / s'arrihet" nga gabimet e vete mesazhit.
// Kur Kafka eshte poshte, eventet NUK duhet te humbasin riprovimet e tyre:
// thjesht presim dhe provojme perseri kur Kafka te kthehet.

const KAFKA_UNAVAILABLE_ERROR_NAMES = new Set([
  "KafkaJSConnectionError",
  "KafkaJSConnectionClosedError",
  "KafkaJSRequestTimeoutError",
  "KafkaJSBrokerNotFound",
  "KafkaJSNoBrokerAvailableError",
  "KafkaJSMetadataNotLoaded",
  "KafkaJSTimeout",
  "KafkaJSLockTimeout",
]);

// Gabime qe Kafka i kthen kur po rindizet ose s'ka leader per partition-in.
const KAFKA_UNAVAILABLE_PROTOCOL_TYPES = new Set([
  "LEADER_NOT_AVAILABLE",
  "NOT_LEADER_FOR_PARTITION",
  "NOT_LEADER_OR_FOLLOWER",
  "REQUEST_TIMED_OUT",
  "NETWORK_EXCEPTION",
  "NOT_ENOUGH_REPLICAS",
  "NOT_ENOUGH_REPLICAS_AFTER_APPEND",
  "COORDINATOR_NOT_AVAILABLE",
]);

const KAFKA_UNAVAILABLE_MESSAGE = /producer is disconnected|ECONNREFUSED|ECONNRESET|ENOTFOUND|ETIMEDOUT|EHOSTUNREACH/i;

export function isKafkaUnavailable(err: unknown): boolean {
  const seen = new Set<unknown>();
  const queue: unknown[] = [err];

  while (queue.length > 0) {
    const e = queue.shift();
    if (!e || typeof e !== "object" || seen.has(e)) continue;
    seen.add(e);

    const { name, type, message, cause, errors } = e as {
      name?: string;
      type?: string;
      message?: string;
      cause?: unknown;
      errors?: unknown[];
    };

    if (name && KAFKA_UNAVAILABLE_ERROR_NAMES.has(name)) return true;
    if (type && KAFKA_UNAVAILABLE_PROTOCOL_TYPES.has(type)) return true;
    if (typeof message === "string" && KAFKA_UNAVAILABLE_MESSAGE.test(message)) return true;

    // kafkajs i mbeshtjell gabimet (p.sh. KafkaJSNumberOfRetriesExceeded -> cause)
    if (cause) queue.push(cause);
    if (Array.isArray(errors)) queue.push(...errors);
  }

  return false;
}

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}