import type { Instrumentation } from 'next';
// Next invokes this for server-side request/render failures. Keep logs free of request data.
export const onRequestError: Instrumentation.onRequestError = async (_error, _request, context) => {
  console.error('BanterBox server request failed', { route: context.routePath, type: context.routeType });
};
