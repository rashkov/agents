const otlpEndpoint = process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
const isRealEndpoint =
  otlpEndpoint &&
  !otlpEndpoint.includes('placeholder') &&
  !otlpEndpoint.includes('your-') &&
  otlpEndpoint !== 'http://localhost:4318';

if (isRealEndpoint) {
  try {
    const { startOpenTelemetrySDK } = await import('@inkeep/agents-api/instrumentation');
    startOpenTelemetrySDK();
    console.log(`[OTEL] Instrumentation enabled (endpoint: ${otlpEndpoint})`);
  } catch (error) {
    console.warn('[OTEL] Failed to start instrumentation:', error);
  }
}
